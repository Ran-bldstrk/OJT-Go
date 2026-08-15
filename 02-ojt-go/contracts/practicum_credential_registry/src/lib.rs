#![no_std]
use soroban_sdk::{contract, contractimpl, symbol_short, Env, Symbol};

#[contract]
pub struct PracticumCredentialRegistry;

#[contractimpl]
impl PracticumCredentialRegistry {
    pub fn health(env: Env) -> Symbol {
        env.events().publish((symbol_short!("health"),), symbol_short!("ok"));
        symbol_short!("ok")
    }
}
