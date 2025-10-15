use hdk::prelude::*;
use serde::{Deserialize, Serialize};

#[hdk_entry_helper]
#[derive(Clone)]
pub struct RoleDelta {
    pub agent: AgentPubKey,
    pub role: String,
    pub add_tags: Vec<EntryHash>,
    pub remove_tags: Vec<EntryHash>
}

// ... (keep all the entry structs, enums, validation helpers, and validate() extern) ...

#[hdk_extern]
fn validate(op: Op) -> ExternResult<ValidateCallbackResult> {
    // ... paste full validation match from generated file ...
}
