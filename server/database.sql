create table users(
       id SERIAL PRIMARY KEY,
       username VARCHAR(255) UNIQUE,
       password VARCHAR(255)
);

create table favorite(
       id SERIAL PRIMARY KEY,
       user_id integer,
       movie_id integer
);