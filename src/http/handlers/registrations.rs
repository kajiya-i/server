use laravel::auth::Auth;
use laravel::hash::Password;
use laravel::inertia::{self, Page, props};
use laravel::model::create;
use laravel::prelude::*;

use crate::http::handlers::dashboard;
use crate::models::User;

#[laravel::input(fills = User)]
#[validate(anyone)]
pub struct Registration {
    #[validate(
        required.message("名前を入力してください。"),
        max_length(255).message("名前は :max 文字以内で入力してください。"),
    )]
    name: String,
    #[transform(lowercase)]
    #[validate(
        required.message("メールアドレスを入力してください。"),
        email.message("メールアドレスの形式が正しくありません。"),
        max_length(255).message("メールアドレスは :max 文字以内で入力してください。"),
        unique(User::email).message("このメールアドレスはすでに登録されています。"),
    )]
    email: String,
    #[validate(
        required.message("パスワードを入力してください。"),
        password.message("パスワードは8文字以上で入力してください。"),
        confirmed.message("確認用のパスワードが一致しません。"),
    )]
    password: Password,
}

pub async fn create() -> Page {
    inertia::render("auth/Register", props! {})
}

pub async fn store(auth: Auth<User>, Valid(form): Valid<Registration>) -> laravel::Result<Redirect> {
    let user = create!(User { ..form }).await?;

    auth.login(&user).await?;
    inertia::flash("toast", "アカウントを作成しました。")?;

    Ok(redirect!(dashboard::show))
}
