CREATE TABLE identity_probe."user" (
    id text PRIMARY KEY, email text UNIQUE NOT NULL, email_verified boolean NOT NULL,
    name text NOT NULL, image text, created_at timestamptz NOT NULL, updated_at timestamptz NOT NULL
);
CREATE TABLE identity_probe.account (
    id text PRIMARY KEY, account_id text NOT NULL, provider_id text NOT NULL,
    user_id text NOT NULL REFERENCES identity_probe."user", password text,
    access_token text, refresh_token text, id_token text, scope text,
    access_token_expires_at timestamptz, refresh_token_expires_at timestamptz,
    created_at timestamptz NOT NULL, updated_at timestamptz NOT NULL, UNIQUE(provider_id, account_id)
);
CREATE TABLE identity_probe.session (
    id text PRIMARY KEY, token text UNIQUE NOT NULL, user_id text NOT NULL REFERENCES identity_probe."user",
    ip_address text, user_agent text, expires_at timestamptz NOT NULL,
    created_at timestamptz NOT NULL, updated_at timestamptz NOT NULL
);
CREATE TABLE identity_probe.verification (
    id text PRIMARY KEY, identifier text NOT NULL, value text NOT NULL,
    expires_at timestamptz NOT NULL, created_at timestamptz NOT NULL, updated_at timestamptz NOT NULL
);
CREATE TABLE identity_probe.bootstrap (
    singleton boolean PRIMARY KEY CHECK (singleton),
    digest bytea NOT NULL CHECK (octet_length(digest) = 32),
    expires_at timestamptz NOT NULL, consumed_at timestamptz
);
CREATE TABLE identity_probe.membership (
    user_id text PRIMARY KEY REFERENCES identity_probe."user",
    role text NOT NULL CHECK (role = 'admin')
);
GRANT USAGE ON SCHEMA identity_probe TO auth_runtime;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA identity_probe TO auth_runtime;
