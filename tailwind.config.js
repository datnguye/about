module.exports = {
    content: ['./templates/**/*.html', './static/js/*.js', './content/**/*.md'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Montserrat', 'system-ui', 'sans-serif'],
                mono: ['JetBrains Mono', 'ui-monospace', 'Menlo', 'monospace']
            }
        }
    }
};
