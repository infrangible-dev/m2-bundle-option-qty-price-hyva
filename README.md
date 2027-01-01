# Infrangible Bundle Option Qty Price Hyvä

Multiplies the prices of custom options that are linked to a bundle option with the quantity of its selected products on the
product page of stores with a Hyvä theme, like
[Bundle Option Qty Price](https://www.infrangible.dev/modules/bundle-option-qty-price) in Luma.

## Features

- The price of the bundle follows the selected products and the entered quantities.
- The price on the product page is the same as in the cart.

## How it works

The links between the options, the cart and the orders are in the base module. This module replaces its template for the
product page, and adds the script. It works with the CSP version of the theme, too.

## Configuration

The bundle option is selected at each custom option of a product, see the base module.

## Requirements

- Magento Open Source or Adobe Commerce 2.4.6 or newer
- PHP 8.1 or newer
- Hyvä Theme 1.3.11 or newer
- `infrangible/m2-bundle-option-qty-price` 2.0

## Installation

```bash
composer require infrangible/m2-bundle-option-qty-price-hyva
bin/magento module:enable Infrangible_BundleOptionQtyPriceHyva
bin/magento setup:upgrade
```

In production mode, also run `bin/magento setup:di:compile` and `bin/magento setup:static-content:deploy`.

## License

Infrangible Bundle Option Qty Price Hyvä is licensed under the MIT License - see the LICENSE file for details.
