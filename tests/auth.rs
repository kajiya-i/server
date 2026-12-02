use app::models::User;
use laravel::testing::prelude::*;

#[laravel::test]
async fn guests_can_view_the_login_and_register_pages(app: Application) {
    app.get("/login")
        .await
        .assert_ok()
        .assert_inertia()
        .component("auth/Login");
    app.get("/register")
        .await
        .assert_ok()
        .assert_inertia()
        .component("auth/Register");
}

#[laravel::test]
async fn users_can_register(app: Application) -> laravel::Result<()> {
    app.post("/register")
        .form([
            ("name", "山田 太郎"),
            ("email", "Taro@Example.com"),
            ("password", "password"),
            ("password_confirmation", "password"),
        ])
        .await
        .assert_redirect_to("/dashboard")
        .assert_authenticated();

    app.assert_database_has("users", json!({ "name": "山田 太郎", "email": "taro@example.com" }))
        .await;

    Ok(())
}

#[laravel::test]
async fn registration_rejects_a_taken_email(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/register")
        .form([
            ("name", "山田 太郎"),
            ("email", user.email.as_str()),
            ("password", "password"),
            ("password_confirmation", "different"),
        ])
        .await
        .assert_invalid_messages(&[("email", "すでに登録されています"), ("password", "一致しません")])
        .assert_guest();

    Ok(())
}

#[laravel::test]
async fn users_can_log_in(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    let response = app
        .post("/login")
        .form([("email", user.email.as_str()), ("password", "password")])
        .await;

    response.assert_redirect_to("/dashboard").assert_authenticated_as(&user);

    app.get("/dashboard")
        .with_cookies_from(&response)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Dashboard")
        .equals("auth.user.name", user.name.as_str());

    Ok(())
}

#[laravel::test]
async fn a_wrong_password_is_rejected(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/login")
        .form([("email", user.email.as_str()), ("password", "wrong")])
        .await
        .assert_invalid_messages(&[("email", "正しくありません")])
        .assert_guest();

    Ok(())
}

#[laravel::test]
async fn login_is_throttled_after_five_failures(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    for _ in 0..5 {
        app.post("/login")
            .form([("email", user.email.as_str()), ("password", "wrong")])
            .await;
    }

    app.post("/login")
        .form([("email", user.email.as_str()), ("password", "password")])
        .await
        .assert_invalid_messages(&[("email", "上限に達しました")])
        .assert_guest();

    Ok(())
}

#[laravel::test]
async fn users_can_log_out(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/logout")
        .acting_as(&user)
        .await
        .assert_redirect_to("/")
        .assert_guest();

    Ok(())
}

#[laravel::test]
async fn guests_are_sent_to_the_login_page(app: Application) {
    app.get("/dashboard").await.assert_redirect_to("/login");
}

#[laravel::test]
async fn signed_in_users_skip_the_landing_page(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.get("/").acting_as(&user).await.assert_redirect_to("/dashboard");

    Ok(())
}
