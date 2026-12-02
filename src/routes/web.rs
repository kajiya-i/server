use laravel::auth::{Authenticate, RedirectIfAuthenticated};
use laravel::head::Head;
use laravel::prelude::*;

use crate::http::handlers::{dashboard, registrations, sessions};

pub fn routes(route: &mut Router) {
    route.middleware(RedirectIfAuthenticated).group(|route| {
        route.inertia("/", "Home");

        route
            .get("/login", sessions::create)
            .with_head(Head::new().title("ログイン"));
        route.post("/login", sessions::store);

        route
            .get("/register", registrations::create)
            .with_head(Head::new().title("新規登録"));
        route.post("/register", registrations::store);
    });

    route.middleware(Authenticate).group(|route| {
        route
            .get("/dashboard", dashboard::show)
            .with_head(Head::new().title("ダッシュボード"));
        route.post("/logout", sessions::destroy);
    });

    route.fallback(async || laravel::abort(404));
}
