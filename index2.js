function hello() {
    fetch("http://localhost:3000/")
        .then((res) => {
            return res.json()
        })
        .then((data) => {
            console.log(data)
        })
}

hello()