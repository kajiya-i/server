use laravel::auth::{Access, policy};
use laravel::model::{BelongsTo, BelongsToMany, Faker, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

use crate::models::User;

#[model]
pub struct Project {
    pub id: i64,
    pub owner_id: i64,
    pub name: String,
    pub key: String,
    pub description: Option<String>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub owner: BelongsTo<User>,
    #[belongs_to_many]
    pub members: BelongsToMany<User>,
}

pub struct ProjectPolicy;

#[policy]
impl ProjectPolicy {
    pub async fn view(user: &User, project: &Project) -> laravel::Result<Access> {
        if Self::is_member(user, project).await? {
            Ok(Access::allow())
        } else {
            Ok(Access::deny_as_not_found())
        }
    }

    pub async fn manage(user: &User, project: &Project) -> laravel::Result<Access> {
        if user.id == project.owner_id {
            Ok(Access::allow())
        } else if Self::is_member(user, project).await? {
            Ok(Access::deny("この操作はプロジェクトのオーナーのみ行えます。"))
        } else {
            Ok(Access::deny_as_not_found())
        }
    }
}

impl ProjectPolicy {
    async fn is_member(user: &User, project: &Project) -> laravel::Result<bool> {
        project.members().query().filter(User::id.eq(user.id)).exists().await
    }
}

#[factory(Project)]
pub struct ProjectFactory;

impl ProjectFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Project> {
        create!(Project {
            owner: User::factory(),
            name: fake.words(2),
            key: fake.unique().alphanumeric(6).to_uppercase(),
        })
    }
}
