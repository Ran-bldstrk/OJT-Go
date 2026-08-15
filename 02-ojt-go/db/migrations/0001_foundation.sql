create table if not exists blockchain_transactions (
  id uuid primary key,
  entity_type text not null,
  entity_id text not null,
  network text not null default 'testnet',
  operation_type text not null,
  stellar_tx_hash text,
  contract_id text,
  xdr text,
  status text not null check (status in ('created','awaiting_signature','signed','submitted','confirmed','failed','unknown','cancelled')),
  submitted_at timestamptz,
  confirmed_at timestamptz,
  failed_at timestamptz,
  error_code text,
  error_message text,
  retry_count integer not null default 0,
  idempotency_key text not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists audit_logs (
  id uuid primary key,
  actor_id text,
  actor_role text,
  action text not null,
  entity_type text not null,
  entity_id text,
  request_id text,
  created_at timestamptz not null default now()
);
