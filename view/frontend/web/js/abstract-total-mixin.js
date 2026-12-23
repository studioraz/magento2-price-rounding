define([], function () {
    'use strict';

    return function (Component) {
        return Component.extend({

            getFormattedPrice: function (price) {
                var config = window.checkoutConfig && window.checkoutConfig.srPriceRounding;
                var superResult = this._super(price);
                var result = String(superResult);

                if (this._shouldHideDecimalZeros(config)) {
                    var decimalSymbol = (window.checkoutConfig && window.checkoutConfig.priceFormat
                        && window.checkoutConfig.priceFormat.decimalSymbol) || '.';
                    var escapedSymbol = decimalSymbol.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                    var zeroDecimalPattern = new RegExp('(\\d)' + escapedSymbol + '0+(\\D*)$');
                    result = result.replace(zeroDecimalPattern, '$1$2');
                }

                return result;
            },

            _shouldHideDecimalZeros: function (config) {
                if (config && config.showDecimalZero === false) { return true; }
                if (window.srPricePrecisionConfig && window.srPricePrecisionConfig.enabled) { return true; }
                if (window.checkoutConfig && window.checkoutConfig.srPricePrecision && window.checkoutConfig.srPricePrecision.enabled) { return true; }
                return false;
            }
        });
    };
});