document.addEventListener('DOMContentLoaded', () => {
    const toggleDark = document.getElementById('toggleDark');
    toggleDark.addEventListener('click', () => {
        if (document.body.classList.contains('dark')) {
            document.body.classList.remove('dark');
        } else {
            document.body.classList.add('dark');
        }
        alert('Dark mode toggled!');
    });
});