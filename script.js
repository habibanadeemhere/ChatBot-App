

function chat() {
    var input = document.getElementById('input').value;
    var chat = document.getElementById('chat');
    var name = "";


    chat.innerHTML += 'You: ' + input + '<br>';

    if (input.toLowerCase() == 'hi') {
        chat.innerHTML += 'Bot: Hello!<br>';
    }
    else if (input.toLowerCase() == 'hello') {
        chat.innerHTML += 'Bot: Hi!<br>';
    }

    else if (input.toLowerCase() == 'how are you?') {
        chat.innerHTML += 'Bot: I am good! What about you? <br>';
    }
    else if (input.toLowerCase() == 'i am good.') {
        chat.innerHTML += 'Bot: Thats Great! Let me know your name <br>';
    }

    else if (name === "" && input.toLowerCase().startsWith("my name is")) {
        name = input.substring(11);
        chat.innerHTML += 'Bot: What a good name, ' + name + '!<br>';
    }

    else if (input.toLowerCase() == 'bye') {
        chat.innerHTML += 'Bot: Goodbye! <br>';
    }

    else {
        chat.innerHTML += "Bot: I didn't understand.<br>";
    }

    document.getElementById('input').value = '';
}