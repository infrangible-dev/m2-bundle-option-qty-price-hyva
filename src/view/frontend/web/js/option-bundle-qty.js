/**
 * Multiplies the prices of custom options that are linked to a bundle option with the quantity of the selected products
 * of the bundle option.
 *
 * @author      Andreas Knollmann
 * @copyright   Copyright (c) 2014-2026 Softwareentwicklung Andreas Knollmann
 * @license     http://www.opensource.org/licenses/mit-license.php MIT
 */
(function () {
    'use strict';

    const data = document.querySelector('[data-option-bundle-quantities]'),
        config = data ? JSON.parse(data.dataset.optionBundleQuantities) : {};
    let quantities = {};

    if (!data) {
        return;
    }

    /**
     * Returns the quantity of the selected products by bundle option ID.
     *
     * @param {Object[]} selection
     *
     * @return {Object}
     */
    function getQuantities(selection) {
        return Object.fromEntries(selection.map((option) => [
            option.optionId,
            option.products.reduce((sum, product) => sum + (parseFloat(product.qty) || 0), 0)
        ]));
    }

    /**
     * Returns the quantity of the bundle options that are linked to a custom option.
     *
     * @param {String} optionId
     *
     * @return {Number}
     */
    function getLinkedQuantity(optionId) {
        return Object.keys(config[optionId] || {}).reduce(
            (sum, bundleOptionId) => sum + (quantities[bundleOptionId] || 0),
            0
        );
    }

    window.addEventListener('update-bundle-option-selection', function (event) {
        const changed = getQuantities(event.detail);

        if (JSON.stringify(changed) !== JSON.stringify(quantities)) {
            quantities = changed;
            document.dispatchEvent(new CustomEvent('infrangible:option-prices-refresh'));
        }
    });

    document.addEventListener('infrangible:option-prices', function (event) {
        const {prices} = event.detail;

        Object.keys(prices).forEach(function (key) {
            const qty = getLinkedQuantity(key.split('_')[0]);

            // without a selected product, the price of one piece applies, like in the cart
            if (qty > 0) {
                prices[key] = Number(prices[key]) * qty;
            }
        });
    });
}());
