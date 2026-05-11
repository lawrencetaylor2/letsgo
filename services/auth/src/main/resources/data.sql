
WITH new_user AS (
insert
into users(username, email, name, avatar_url, enabled)
values ('josh', 'josh@nomail.com', 'Josh', 'https://i.pravatar.cc/100', true)
RETURNING id
),
new_password AS (
insert
into user_passwords(user_id, password)
SELECT id, '843b103f6c09de407d366f8ff6553691767a35dbaf870cad47e86945c4103be85ee8ea49509b9502'
FROM new_user
    )
insert into authorities (user_id, authority)
SELECT id, 'ROLE_USER' FROM new_user;


WITH new_user AS (

insert into users(username, email, name, avatar_url, enabled)
values ('rob', 'rob@nomail.com', 'Rob', 'https://i.pravatar.cc/100', true)
RETURNING id
),
new_password AS (
insert
into user_passwords(user_id, password)
SELECT id, 'a94f80ed1a6677dedb489a6912e6c83a7c2a7ada2c4d739dd4a4ab9e454d3d875134fa4480b19c55'
FROM new_user
)
insert into authorities (user_id, authority)
SELECT id, 'ROLE_USER' FROM new_user;

WITH new_user AS (
insert into users(username, email, name, avatar_url, enabled)
values ('accountant', 'accountant@nomail.com', 'Accountant', 'https://i.pravatar.cc/100', true)
RETURNING id
),
    new_password AS (
insert
into user_passwords(user_id, password)
SELECT id, 'a94f80ed1a6677dedb489a6912e6c83a7c2a7ada2c4d739dd4a4ab9e454d3d875134fa4480b19c55'
FROM new_user
)
insert into authorities (user_id, authority)
SELECT id, 'ROLE_ACCOUNTANT' FROM new_user;

update user_passwords
set password = '{sha256}' || password;
