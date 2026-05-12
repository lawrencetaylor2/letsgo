-- Dashboard domain schema
-- Depends on: users table created by the auth service schema

DROP TABLE IF EXISTS widget_layouts CASCADE;
DROP TABLE IF EXISTS flights CASCADE;
DROP TABLE IF EXISTS budget_items CASCADE;
DROP TABLE IF EXISTS votes CASCADE;
DROP TABLE IF EXISTS poll_options CASCADE;
DROP TABLE IF EXISTS polls CASCADE;
DROP TABLE IF EXISTS trip_members CASCADE;
DROP TABLE IF EXISTS trip_images CASCADE;
DROP TABLE IF EXISTS trips CASCADE;

CREATE TABLE trips
(
    trip_id          UUID PRIMARY KEY         DEFAULT gen_random_uuid(),
    name             VARCHAR(255)   NOT NULL,
    country          VARCHAR(100)   NOT NULL,
    days             INT            NOT NULL CHECK (days > 0),
    price_per_person DECIMAL(10, 2) NOT NULL,
    rating           DECIMAL(3, 2),
    review_count     INT,
    color            VARCHAR(7)     NOT NULL   DEFAULT '#FF4D1C',
    description      TEXT,
    tags             TEXT           NOT NULL   DEFAULT '',
    highlights       TEXT           NOT NULL   DEFAULT '',
    created_at       TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at       TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE trip_images
(
    image_id      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    trip_id       UUID         NOT NULL REFERENCES trips (trip_id) ON DELETE CASCADE,
    url           VARCHAR(500) NOT NULL,
    display_order INT          NOT NULL DEFAULT 0
);

CREATE INDEX idx_trip_images_trip_id ON trip_images (trip_id);

-- role = 'organizer' can add/remove members and manage the trip
-- Partial unique index enforces exactly one organizer per trip
CREATE TABLE trip_members
(
    member_id   UUID        PRIMARY KEY      DEFAULT gen_random_uuid(),
    trip_id     UUID        NOT NULL REFERENCES trips (trip_id) ON DELETE CASCADE,
    user_id     UUID        NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    role        VARCHAR(20) NOT NULL DEFAULT 'member' CHECK (role IN ('organizer', 'member')),
    rsvp_status VARCHAR(10) NOT NULL DEFAULT 'pending' CHECK (rsvp_status IN ('going', 'maybe', 'pending')),
    joined_at   TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_trip_member UNIQUE (trip_id, user_id)
);

CREATE UNIQUE INDEX one_organizer_per_trip ON trip_members (trip_id) WHERE role = 'organizer';
CREATE INDEX idx_trip_members_user_id ON trip_members (user_id);

CREATE TABLE polls
(
    poll_id    UUID PRIMARY KEY         DEFAULT gen_random_uuid(),
    trip_id    UUID NOT NULL REFERENCES trips (trip_id) ON DELETE CASCADE,
    question   TEXT NOT NULL,
    created_by UUID REFERENCES users (id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_polls_trip_id ON polls (trip_id);

CREATE TABLE poll_options
(
    option_id     UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    poll_id       UUID         NOT NULL REFERENCES polls (poll_id) ON DELETE CASCADE,
    label         VARCHAR(255) NOT NULL,
    color         VARCHAR(7)   NOT NULL DEFAULT '#FF4D1C',
    display_order INT          NOT NULL DEFAULT 0
);

CREATE INDEX idx_poll_options_poll_id ON poll_options (poll_id);

-- uq_poll_vote enforces one vote per user per poll
CREATE TABLE votes
(
    vote_id   UUID PRIMARY KEY         DEFAULT gen_random_uuid(),
    poll_id   UUID NOT NULL REFERENCES polls (poll_id)        ON DELETE CASCADE,
    option_id UUID NOT NULL REFERENCES poll_options (option_id) ON DELETE CASCADE,
    user_id   UUID NOT NULL REFERENCES users (id)             ON DELETE CASCADE,
    voted_at  TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_poll_vote UNIQUE (poll_id, user_id)
);

CREATE INDEX idx_votes_option_id ON votes (option_id);

CREATE TABLE budget_items
(
    item_id       UUID           PRIMARY KEY DEFAULT gen_random_uuid(),
    trip_id       UUID           NOT NULL REFERENCES trips (trip_id) ON DELETE CASCADE,
    label         VARCHAR(100)   NOT NULL,
    icon          VARCHAR(10)    NOT NULL DEFAULT '💰',
    budget_amount DECIMAL(12, 2) NOT NULL CHECK (budget_amount >= 0),
    spent_amount  DECIMAL(12, 2) NOT NULL DEFAULT 0 CHECK (spent_amount >= 0),
    display_order INT            NOT NULL DEFAULT 0,
    created_at    TIMESTAMP WITH TIME ZONE  DEFAULT CURRENT_TIMESTAMP,
    updated_at    TIMESTAMP WITH TIME ZONE  DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_budget_items_trip_id ON budget_items (trip_id);

CREATE TABLE flights
(
    flight_id        UUID           PRIMARY KEY DEFAULT gen_random_uuid(),
    trip_id          UUID           NOT NULL REFERENCES trips (trip_id) ON DELETE CASCADE,
    airline          VARCHAR(100)   NOT NULL,
    origin_code      VARCHAR(10)    NOT NULL,
    destination_code VARCHAR(10)    NOT NULL,
    price_per_person DECIMAL(10, 2) NOT NULL,
    duration         VARCHAR(20)    NOT NULL,
    stops            INT            NOT NULL DEFAULT 0 CHECK (stops >= 0),
    is_best_value    BOOLEAN        NOT NULL DEFAULT FALSE,
    created_at       TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_flights_trip_id ON flights (trip_id);

-- Persists per-user widget positions/sizes for the dashboard canvas
CREATE TABLE widget_layouts
(
    layout_id    UUID         PRIMARY KEY      DEFAULT gen_random_uuid(),
    trip_id      UUID         NOT NULL REFERENCES trips (trip_id) ON DELETE CASCADE,
    user_id      UUID         NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    widget_type  VARCHAR(20)  NOT NULL CHECK (widget_type IN ('ai', 'rsvp', 'polls', 'budget', 'flights')),
    widget_title VARCHAR(100) NOT NULL,
    x            INT          NOT NULL DEFAULT 0,
    y            INT          NOT NULL DEFAULT 0,
    w            INT          NOT NULL DEFAULT 400,
    h            INT          NOT NULL DEFAULT 300,
    z            INT          NOT NULL DEFAULT 1,
    CONSTRAINT uq_widget_layout UNIQUE (trip_id, user_id, widget_type)
);

CREATE INDEX idx_widget_layouts_user_id ON widget_layouts (user_id);
