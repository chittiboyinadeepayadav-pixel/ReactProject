<html>
<head>
<title>Event Listeners Example</title>
<style>
    body {
        font-family: Arial, Sans-Serif;
        text-align: center;
        margin-top: 50px;
    }
    #result {
        margin: 40px;
        padding: 10px;
        font-size: 16px;
    }
    #output {
        margin-top: 20px;
        font-size: 18px;
        color: green;
    }
</style>
</head>
<body>
<h1>Event Listeners Example</h1>
<button id="myBtn">Click Me</button>
<p id="msg">Message will appear here...</p>
<input type="text" id="nameInput" placeholder="Type something...">
<script>
    const button = document.getElementById("myBtn");
    const msg = document.getElementById("msg");
    const nameInput = document.getElementById("nameInput");
    button.addEventListener("click", () => {
        msg.textContent = "Button was clicked!";
    });
    button.addEventListener("mouseover", () => {
        msg.textContent = "Mouse is over the button!";
    });
    nameInput.addEventListener("input", () => {
        msg.textContent = "You typed: " + nameInput.value;
    });
</script>
</body>
</html>
