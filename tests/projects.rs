use app::models::{Project, User};
use laravel::testing::prelude::*;

async fn project_owned_by(owner: &User) -> laravel::Result<Project> {
    Project::factory()
        .for_(Project::owner, owner)
        .has(Project::members, owner)
        .create()
        .await
}

#[laravel::test]
async fn users_see_only_their_projects(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let mine = project_owned_by(&user).await?;
    project_owned_by(&User::factory().create().await?).await?;

    app.get("/projects")
        .acting_as(&user)
        .await
        .assert_ok()
        .assert_inertia()
        .component("projects/Index")
        .has_count("projects", 1)
        .equals("projects.0.id", mine.id);

    Ok(())
}

#[laravel::test]
async fn users_can_create_a_project(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/projects")
        .acting_as(&user)
        .form([("name", "社内ポータル"), ("key", "portal"), ("description", "")])
        .await
        .assert_redirect();

    let project = Project::query()
        .filter(Project::key.eq("PORTAL"))
        .first_or_fail()
        .await?;

    assert_eq!(project.owner_id, user.id);
    assert_eq!(project.description, None);
    app.assert_database_has("project_user", json!({ "project_id": project.id, "user_id": user.id }))
        .await;

    Ok(())
}

#[laravel::test]
async fn project_keys_must_be_valid_and_unique(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let taken = project_owned_by(&user).await?;

    app.post("/projects")
        .acting_as(&user)
        .form([("name", "A"), ("key", taken.key.as_str())])
        .await
        .assert_invalid_messages(&[("key", "すでに使われています")]);

    app.post("/projects")
        .acting_as(&user)
        .form([("name", "A"), ("key", "1-abc")])
        .await
        .assert_invalid_messages(&[("key", "英字で始まる")]);

    Ok(())
}

#[laravel::test]
async fn outsiders_cannot_see_that_a_project_exists(app: Application) -> laravel::Result<()> {
    let project = project_owned_by(&User::factory().create().await?).await?;
    let outsider = User::factory().create().await?;

    app.get(format!("/projects/{}", project.id))
        .acting_as(&outsider)
        .await
        .assert_not_found();

    Ok(())
}

#[laravel::test]
async fn members_can_view_but_not_manage_a_project(app: Application) -> laravel::Result<()> {
    let project = project_owned_by(&User::factory().create().await?).await?;
    let member = User::factory().create().await?;
    project.members().attach(&member).await?;

    app.get(format!("/projects/{}", project.id))
        .acting_as(&member)
        .await
        .assert_ok()
        .assert_inertia()
        .component("projects/Show")
        .has_count("members", 2)
        .equals("canManage", false);

    app.put(format!("/projects/{}", project.id))
        .acting_as(&member)
        .form([("name", "乗っ取り")])
        .await
        .assert_forbidden();

    app.delete(format!("/projects/{}", project.id))
        .acting_as(&member)
        .await
        .assert_forbidden();

    Ok(())
}

#[laravel::test]
async fn owners_can_update_and_delete_a_project(app: Application) -> laravel::Result<()> {
    let owner = User::factory().create().await?;
    let project = project_owned_by(&owner).await?;

    app.put(format!("/projects/{}", project.id))
        .acting_as(&owner)
        .form([("name", "新しい名前"), ("description", "説明文")])
        .await
        .assert_redirect_to(format!("/projects/{}", project.id));

    app.assert_database_has(
        "projects",
        json!({ "id": project.id, "name": "新しい名前", "description": "説明文" }),
    )
    .await;

    app.delete(format!("/projects/{}", project.id))
        .acting_as(&owner)
        .await
        .assert_redirect_to("/projects");

    app.assert_model_missing(&project).await;

    Ok(())
}

#[laravel::test]
async fn owners_can_add_and_remove_members(app: Application) -> laravel::Result<()> {
    let owner = User::factory().create().await?;
    let project = project_owned_by(&owner).await?;
    let colleague = User::factory().create().await?;

    app.post(format!("/projects/{}/members", project.id))
        .acting_as(&owner)
        .form([("email", colleague.email.as_str())])
        .await
        .assert_redirect();

    app.assert_database_has(
        "project_user",
        json!({ "project_id": project.id, "user_id": colleague.id }),
    )
    .await;

    app.post(format!("/projects/{}/members", project.id))
        .acting_as(&owner)
        .form([("email", colleague.email.as_str())])
        .await
        .assert_invalid_messages(&[("email", "すでにメンバーです")]);

    app.delete(format!("/projects/{}/members/{}", project.id, colleague.id))
        .acting_as(&owner)
        .await
        .assert_redirect();

    app.assert_database_missing(
        "project_user",
        json!({ "project_id": project.id, "user_id": colleague.id }),
    )
    .await;

    Ok(())
}

#[laravel::test]
async fn the_owner_cannot_be_removed(app: Application) -> laravel::Result<()> {
    let owner = User::factory().create().await?;
    let project = project_owned_by(&owner).await?;

    app.delete(format!("/projects/{}/members/{}", project.id, owner.id))
        .acting_as(&owner)
        .await
        .assert_forbidden();

    Ok(())
}

#[laravel::test]
async fn removing_a_non_member_is_not_found(app: Application) -> laravel::Result<()> {
    let owner = User::factory().create().await?;
    let project = project_owned_by(&owner).await?;
    let stranger = User::factory().create().await?;

    app.delete(format!("/projects/{}/members/{}", project.id, stranger.id))
        .acting_as(&owner)
        .await
        .assert_not_found();

    Ok(())
}
