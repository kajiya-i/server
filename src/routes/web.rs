use laravel::prelude::*;

pub fn routes(route: &mut Router) {
    route.inertia("/", "Home");

    route.fallback(async || laravel::abort(404));
}
