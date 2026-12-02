use laravel::inertia;
use laravel::prelude::*;
use laravel::validation::invalid;

use crate::models::{Project, ProjectPolicy, User};

#[laravel::input]
#[validate(authorize(ProjectPolicy::manage, route("project")))]
pub struct NewMember {
    #[transform(lowercase)]
    #[validate(
        required.message("メールアドレスを入力してください。"),
        email.message("メールアドレスの形式が正しくありません。"),
        exists(User::email).message("このメールアドレスのユーザーは見つかりません。"),
    )]
    email: String,
}

pub async fn store(project: Project, Valid(form): Valid<NewMember>) -> laravel::Result<Redirect> {
    let user = User::query()
        .filter(User::email.eq(&form.email))
        .first_or_fail()
        .await?;

    if project.members().query().filter(User::id.eq(user.id)).exists().await? {
        invalid!(email => "このユーザーはすでにメンバーです。");
    }

    project.members().attach(&user).await?;

    inertia::flash("toast", format!("{} さんをメンバーに追加しました。", user.name))?;

    Ok(Redirect::back())
}

pub async fn destroy(
    Authenticated(user): Authenticated<User>,
    project: Project,
    request: Request,
) -> laravel::Result<Redirect> {
    user.authorize(ProjectPolicy::manage, &project).await?;

    let member: User = request.model("member").await?;

    if member.id == project.owner_id {
        laravel::abort!(403);
    }

    project.members().detach(&member).await?;

    inertia::flash("toast", format!("{} さんをメンバーから外しました。", member.name))?;

    Ok(Redirect::back())
}
