
<?php
/**
 * Plugin Name: Headline Roulette
 * Plugin URI: https://example.com/
 * Description: A fun random headline generator for content creators.
 * Version: 1.0.0
 * Author: Dipali
 * Text Domain: headline-roulette
 * Requires at least: 6.0
 * Requires PHP: 7.4
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Define plugin constants.
 */
define( 'HEADLINE_ROULETTE_VERSION', '1.0.0' );
define( 'HEADLINE_ROULETTE_URL', plugin_dir_url( __FILE__ ) );
define( 'HEADLINE_ROULETTE_PATH', plugin_dir_path( __FILE__ ) );

/**
 * Load plugin assets inside the Gutenberg editor.
 */
function headline_roulette_enqueue_assets() {

    // JavaScript file.
    wp_enqueue_script(
        'headline-roulette-editor',
        HEADLINE_ROULETTE_URL . 'assets/editor.js',
        array(
            'wp-plugins',
            'wp-edit-post',
            'wp-element',
            'wp-components',
            'wp-data'
        ),
        HEADLINE_ROULETTE_VERSION,
        true
    );

    // CSS file.
    wp_enqueue_style(
        'headline-roulette-editor-style',
        HEADLINE_ROULETTE_URL . 'assets/editor.css',
        array(),
        HEADLINE_ROULETTE_VERSION
    );
}

add_action(
    'enqueue_block_editor_assets',
    'headline_roulette_enqueue_assets'
);
