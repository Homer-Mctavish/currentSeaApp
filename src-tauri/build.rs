fn main() {
  println!("cargo:rerun-if-changed=../workdir/currentSeaApp.happ");
  tauri_build::build()
}
