import html

# Practice Challenge: Simulate and remediate an XSS injection.

# 1. Insecure Request Handler (Vulnerable to XSS)
def insecure_handler(query_param: str) -> str:
    # Directly concatenating raw user input allows execution of arbitrary script tags
    return f"<h1>Search Results</h1><p>You searched for: {query_param}</p>"

# 2. Secure Request Handler (Remediated)
def secure_handler(query_param: str) -> str:
    # Sanitize user input by escaping HTML special characters
    sanitized_input = html.escape(query_param)
    return f"<h1>Search Results</h1><p>You searched for: {sanitized_input}</p>"

# --- Verification & Simulation ---
if __name__ == "__main__":
    # Attack payload
    malicious_payload = "<script>alert('Stealing cookies: ' + document.cookie)</script>"
    
    print("Simulating XSS Injection...")
    print(f"Payload: {malicious_payload}\n")
    
    # Insecure output
    insecure_out = insecure_handler(malicious_payload)
    print("--- Insecure Output (Vulnerable) ---")
    print(insecure_out)
    print("------------------------------------\n")
    
    # Secure output
    secure_out = secure_handler(malicious_payload)
    print("--- Secure Output (Remediated) ---")
    print(secure_out)
    print("----------------------------------")
    
    # Verify XSS was mitigated
    assert "<script>" not in secure_out, "Security Assertion Error: script tag escaped incorrectly!"
    print("\n✓ Cybersecurity XSS remediation challenge passed successfully!")
