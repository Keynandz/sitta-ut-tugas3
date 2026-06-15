Vue.component('app-modal', {
    template: '#tpl-app-modal',
    props: {
        visible: {
            type: Boolean,
            default: false
        },
        title: {
            type: String,
            default: 'Konfirmasi'
        },
        confirmText: {
            type: String,
            default: 'Ya, Hapus'
        },
        showFooter: {
            type: Boolean,
            default: true
        }
    }
});
