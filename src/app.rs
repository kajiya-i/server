use laravel::foundation::ApplicationBuilder;
use laravel::head::{Head, Robots};
use laravel::prelude::*;
use laravel::{Application, inertia, model};

use crate::http::middleware::{HandleInertiaRequests, example_middleware};
use crate::models::User;
use crate::routes;

pub fn configure() -> ApplicationBuilder {
    Application::configure()
        .with_migrations(laravel::db::migrations!("database/migrations"))
        .with_schema(laravel::db::schema!("database/schema"))
        .with_auth(|auth, _| {
            auth.session::<model::Users<User>>();
        })
        .with_routing(|routing, _| {
            routing
                .web(routes::web::routes)
                .api(routes::api::routes)
                .channels(routes::channels::routes)
                .health("/up");
        })
        .with_middleware(|middleware, _| {
            middleware.web(|web| {
                web.append(inertia::middleware(HandleInertiaRequests))
                    .append(example_middleware);
            });
        })
        .with_errors(|errors, _| {
            errors.respond(|response, _error, request| {
                if response.status() == 419 && request.header("X-Inertia").is_some() {
                    return Redirect::back()
                        .status(303)
                        .with("status", "ページの有効期限が切れました。もう一度お試しください。")
                        .into_response();
                }

                response
            });
        })
        .with_head(|head, _| {
            head.errors(Head::new().robots([Robots::NoIndex, Robots::Follow]));

            head.error(403, Head::new().title("アクセス権限がありません"));
            head.error(404, Head::new().title("ページが見つかりません"));
            head.error(500, Head::new().title("サーバーエラー"));
        })
}

pub fn create() -> Application {
    configure().create()
}
