#![cfg(test)]
use super::*;
use soroban_sdk::Env;
#[test]
fn health_emits_ok() { let env = Env::default(); assert_eq!(PracticumCredentialRegistry::health(env), soroban_sdk::symbol_short!("ok")); }
