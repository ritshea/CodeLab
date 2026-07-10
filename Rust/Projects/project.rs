fn get_length(s: &String) -> usize {
    s.len()
}

fn main() {
    let s = String::from("Rust");
    println!("Len: {}", get_length(&s));
}