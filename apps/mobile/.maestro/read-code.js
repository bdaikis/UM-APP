// Reads the latest sign-in code for EMAIL from the local Mailpit inbox.
const search = http.get('http://127.0.0.1:54324/api/v1/search?query=' + encodeURIComponent('to:"' + EMAIL + '"'));
const id = json(search.body).messages[0].ID;
const message = http.get('http://127.0.0.1:54324/api/v1/message/' + id);
output.code = json(message.body).Text.match(/\b(\d{6})\b/)[1];
