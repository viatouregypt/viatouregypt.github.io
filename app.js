(function () {
    var form = document.getElementById('booking-form');
    if (!form) return;

    var nameField = document.getElementById('via-name');
    var tourField = document.getElementById('via-tour');
    var dateField = document.getElementById('via-date');
    var peopleField = document.getElementById('via-people');
    var notesField = document.getElementById('via-notes');
    var messageEl = document.getElementById('via-message');
    var sendLink = document.getElementById('via-send');
    var mailLink = document.getElementById('via-mail');
    var copyButton = document.getElementById('via-copy');

    var PHONE = '201015252418';
    var EMAIL = 'adel04003@gmail.com';

    function tourLine() {
        if (!tourField.value) return 'Tour: not sure yet';
        var option = tourField.options[tourField.selectedIndex];
        return 'Tour: ' + option.textContent.trim();
    }

    function compose() {
        var lines = ['Hello Via Tour Egypt, I would like to book a tour.'];
        if (nameField.value.trim()) lines.push('Name: ' + nameField.value.trim());
        lines.push(tourLine());
        if (dateField.value) lines.push('Date: ' + dateField.value);
        if (peopleField.value.trim()) lines.push('People: ' + peopleField.value.trim());
        if (notesField.value.trim()) lines.push('Notes: ' + notesField.value.trim());
        lines.push('Please confirm availability and the total price.');
        return lines.join('\n');
    }

    function update() {
        var message = compose();
        messageEl.textContent = message;
        sendLink.href = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(message);
        mailLink.href = 'mailto:' + EMAIL
            + '?subject=' + encodeURIComponent('Booking request')
            + '&body=' + encodeURIComponent(message);
    }

    form.addEventListener('submit', function (event) { event.preventDefault(); });
    [nameField, tourField, dateField, peopleField, notesField].forEach(function (field) {
        field.addEventListener('input', update);
        field.addEventListener('change', update);
    });
    update();

    function flash(text) {
        var original = 'Copy the message';
        copyButton.textContent = text;
        window.setTimeout(function () { copyButton.textContent = original; }, 2000);
    }

    copyButton.addEventListener('click', function () {
        var message = compose();
        function fallback() {
            var area = document.createElement('textarea');
            area.value = message;
            area.setAttribute('readonly', '');
            area.style.position = 'fixed';
            area.style.top = '-1000px';
            document.body.appendChild(area);
            area.select();
            var copied = false;
            try { copied = document.execCommand('copy'); } catch (error) { copied = false; }
            document.body.removeChild(area);
            flash(copied ? 'Copied' : 'Copy blocked, select the text above');
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(message).then(function () { flash('Copied'); }, fallback);
        } else {
            fallback();
        }
    });
}());
