Vue.component('status-badge', {
    template: '#tpl-status-badge',
    props: {
        qty: {
            type: Number,
            required: true
        },
        safety: {
            type: Number,
            required: true
        },
        catatanHtml: {
            type: String,
            default: ''
        }
    },
    data: function() {
        return {
            showTooltip: false
        };
    }
});
