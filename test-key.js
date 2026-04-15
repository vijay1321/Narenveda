async function testKey() {
    console.log("Testing Web3Forms Key...");
    const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        body: JSON.stringify({
            access_key: "6160d19b-46d8-444d-89b6-29f6af3b07d0",
            name: "Test User",
            email: "test@example.com",
            message: "Testing the connection"
        })
    });
    const result = await response.json();
    console.log(JSON.stringify(result, null, 2));
}

testKey().catch(err => console.error(err));
