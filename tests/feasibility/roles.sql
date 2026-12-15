-- Isolated fixture. The credentials are usable only inside the disposable test network.
CREATE ROLE migration_owner LOGIN PASSWORD 'disposable-fixture';
CREATE ROLE auth_runtime LOGIN PASSWORD 'disposable-fixture';
CREATE ROLE queue_runtime LOGIN PASSWORD 'disposable-fixture';
CREATE ROLE collector_runtime LOGIN PASSWORD 'disposable-fixture';
REVOKE CREATE, TEMPORARY ON DATABASE feasibility FROM PUBLIC;
REVOKE CREATE ON SCHEMA public FROM PUBLIC;
GRANT CREATE ON DATABASE feasibility TO migration_owner;
CREATE SCHEMA identity_probe AUTHORIZATION migration_owner;
CREATE SCHEMA delivery_probe AUTHORIZATION migration_owner;

-- Fail the probe if runtime asks for DDL, including via a library maintenance task.
CREATE FUNCTION public.reject_runtime_ddl() RETURNS event_trigger LANGUAGE plpgsql AS $$
BEGIN
  IF current_user IN ('auth_runtime', 'queue_runtime', 'collector_runtime') THEN
    RAISE EXCEPTION 'Unexpected fixture runtime DDL: %', TG_TAG;
  END IF;
END;
$$;
CREATE EVENT TRIGGER reject_runtime_ddl ON ddl_command_start
  EXECUTE FUNCTION public.reject_runtime_ddl();
