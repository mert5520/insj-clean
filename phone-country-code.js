Insider.eventManager.once('change.country:code:list:' + 12413, '.ins-phone-country-code-list', function() {
    var selectedOption = Insider.dom(this).find('option:selected');
    var selectedWrapElement = Insider.dom(this).parents('.ins-element-wrap:eq(0)');
    selectedWrapElement.find('.ins-country-flag').text(selectedOption.attr('data-country-name'));
    selectedWrapElement.find('.ins-dial-code').text(selectedOption.attr('value'));
}); 