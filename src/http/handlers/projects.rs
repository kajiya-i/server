use laravel::db;
use laravel::head::{self, Head};
use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::{Project, ProjectPolicy, User};

pub mod members;

#[laravel::input(fills = Project)]
#[validate(authenticated)]
pub struct NewProject {
    #[validate(
        required.message("プロジェクト名を入力してください。"),
        max_length(100).message("プロジェクト名は :max 文字以内で入力してください。"),
    )]
    name: String,
    #[transform(uppercase)]
    #[validate(
        required.message("プロジェクトキーを入力してください。"),
        regex(r"\A[A-Z][A-Z0-9]{1,9}\z")
            .message("プロジェクトキーは英字で始まる 2〜10 文字の英数字で入力してください。"),
        unique(Project::key).message("このプロジェクトキーはすでに使われています。"),
    )]
    key: String,
    #[validate(max_length(2000).message("説明は :max 文字以内で入力してください。"))]
    description: Option<String>,
}

#[laravel::input(fills = Project)]
#[validate(authorize(ProjectPolicy::manage, route("project")))]
pub struct ProjectChanges {
    #[validate(
        required.message("プロジェクト名を入力してください。"),
        max_length(100).message("プロジェクト名は :max 文字以内で入力してください。"),
    )]
    name: String,
    #[validate(max_length(2000).message("説明は :max 文字以内で入力してください。"))]
    description: Option<String>,
}

#[laravel::auth::page(home)]
pub async fn index(Authenticated(user): Authenticated<User>) -> laravel::Result<Page> {
    let projects = user
        .projects()
        .query()
        .with_count(Project::members)
        .order_by(Project::name)
        .get()
        .await?;

    head::merge(Head::new().title("プロジェクト"));

    Ok(inertia::render("projects/Index", props! { projects }))
}

pub async fn create() -> Page {
    head::merge(Head::new().title("新しいプロジェクト"));

    inertia::render("projects/Create", props! {})
}

pub async fn store(
    Authenticated(user): Authenticated<User>,
    Valid(form): Valid<NewProject>,
) -> laravel::Result<Redirect> {
    let project = db::transaction(async |_| {
        let project = create!(Project { owner: &user, ..form }).await?;
        project.members().attach(&user).await?;

        Ok(project)
    })
    .await?;

    inertia::flash("toast", "プロジェクトを作成しました。")?;

    Ok(redirect!(show, &project))
}

pub async fn show(Authenticated(user): Authenticated<User>, project: Project) -> laravel::Result<Page> {
    user.authorize(ProjectPolicy::view, &project).await?;

    let members = project.members().query().order_by(User::name).get().await?;
    let can_manage = user.can(ProjectPolicy::manage, &project).await?;

    head::merge(Head::new().title(&project.name));

    Ok(inertia::render(
        "projects/Show",
        props! { project, members, "canManage" => can_manage },
    ))
}

pub async fn edit(Authenticated(user): Authenticated<User>, project: Project) -> laravel::Result<Page> {
    user.authorize(ProjectPolicy::manage, &project).await?;

    head::merge(Head::new().title(format!("{} の設定", project.name)));

    Ok(inertia::render("projects/Edit", props! { project }))
}

pub async fn update(mut project: Project, Valid(form): Valid<ProjectChanges>) -> laravel::Result<Redirect> {
    update!(project { ..form }).await?;

    inertia::flash("toast", "プロジェクトを更新しました。")?;

    Ok(redirect!(show, &project))
}

pub async fn destroy(Authenticated(user): Authenticated<User>, project: Project) -> laravel::Result<Redirect> {
    user.authorize(ProjectPolicy::manage, &project).await?;

    project.delete().await?;

    inertia::flash("toast", "プロジェクトを削除しました。")?;

    Ok(redirect!(index))
}
