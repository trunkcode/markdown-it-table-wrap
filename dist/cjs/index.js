"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = markdownitTableWrap;
function markdownitTableWrap(md) {
    const rules = md.renderer.rules;
    rules.table_open = function () {
        return '<div class="table-responsive"><table class="table table-striped">';
    };
    rules.table_close = function () {
        return '</table></div>';
    };
}
