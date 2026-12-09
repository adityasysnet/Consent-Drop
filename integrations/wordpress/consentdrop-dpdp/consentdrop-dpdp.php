<?php
/**
 * Plugin Name:       ConsentDrop DPDP Consent
 * Plugin URI:        https://consentdrop.gstmaker.com/integrations
 * Description:       1-line DPDP Act, 2023 multilingual consent notice, tamper-evident SHA-256 logging, and hosted data-rights link for WordPress & WooCommerce.
 * Version:           1.0.0
 * Requires at least: 6.0
 * Requires PHP:      7.4
 * Author:            ConsentDrop by GST Maker
 * Author URI:        https://consentdrop.gstmaker.com
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       consentdrop-dpdp-consent
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'CONSENTDROP_DEFAULT_CDN', 'https://consentdrop-cdn.gstmaker.com' );

/**
 * Register plugin settings.
 */
function consentdrop_register_settings() {
	register_setting(
		'consentdrop_settings_group',
		'consentdrop_site_key',
		array(
			'type'              => 'string',
			'sanitize_callback' => 'sanitize_text_field',
			'default'           => '',
		)
	);

	register_setting(
		'consentdrop_settings_group',
		'consentdrop_cdn_url',
		array(
			'type'              => 'string',
			'sanitize_callback' => 'esc_url_raw',
			'default'           => CONSENTDROP_DEFAULT_CDN,
		)
	);
}
add_action( 'admin_init', 'consentdrop_register_settings' );

/**
 * Add Settings -> ConsentDrop DPDP menu page.
 */
function consentdrop_add_admin_menu() {
	add_options_page(
		'ConsentDrop DPDP',
		'ConsentDrop DPDP',
		'manage_options',
		'consentdrop-dpdp',
		'consentdrop_render_settings_page'
	);
}
add_action( 'admin_menu', 'consentdrop_add_admin_menu' );

/**
 * Render admin settings page.
 */
function consentdrop_render_settings_page() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$site_key = get_option( 'consentdrop_site_key', '' );
	$cdn_url  = get_option( 'consentdrop_cdn_url', CONSENTDROP_DEFAULT_CDN );
	if ( empty( $cdn_url ) ) {
		$cdn_url = CONSENTDROP_DEFAULT_CDN;
	}
	?>
	<div class="wrap">
		<h1>ConsentDrop — DPDP Act, 2023 Consent Kit</h1>
		<p>
			Enter your <strong>Site Key</strong> from
			<a href="https://consentdrop.gstmaker.com/sites" target="_blank" rel="noopener noreferrer">consentdrop.gstmaker.com/sites</a>
			to enable your Rule 3 multilingual consent notice and SHA-256 consent logging.
		</p>
		<form method="post" action="options.php">
			<?php settings_fields( 'consentdrop_settings_group' ); ?>
			<table class="form-table" role="presentation">
				<tr>
					<th scope="row">
						<label for="consentdrop_site_key">Site Key</label>
					</th>
					<td>
						<input
							type="text"
							id="consentdrop_site_key"
							name="consentdrop_site_key"
							value="<?php echo esc_attr( $site_key ); ?>"
							placeholder="cd_live_xxxxxxxxxxxx"
							class="regular-text"
						/>
						<p class="description">Find this in your ConsentDrop Dashboard &rarr; Sites &amp; Notices.</p>
					</td>
				</tr>
				<tr>
					<th scope="row">
						<label for="consentdrop_cdn_url">Widget CDN URL</label>
					</th>
					<td>
						<input
							type="url"
							id="consentdrop_cdn_url"
							name="consentdrop_cdn_url"
							value="<?php echo esc_attr( $cdn_url ); ?>"
							class="regular-text"
						/>
						<p class="description">Default: <code><?php echo esc_html( CONSENTDROP_DEFAULT_CDN ); ?></code></p>
					</td>
				</tr>
			</table>
			<?php submit_button( 'Save ConsentDrop Settings' ); ?>
		</form>
	</div>
	<?php
}

/**
 * Enqueue ConsentDrop widget script on the public frontend.
 */
function consentdrop_enqueue_widget() {
	if ( is_admin() ) {
		return;
	}

	$site_key = trim( (string) get_option( 'consentdrop_site_key', '' ) );
	if ( empty( $site_key ) ) {
		return;
	}

	$cdn_url = untrailingslashit(
		trim( (string) get_option( 'consentdrop_cdn_url', CONSENTDROP_DEFAULT_CDN ) )
	);
	if ( empty( $cdn_url ) ) {
		$cdn_url = CONSENTDROP_DEFAULT_CDN;
	}

	wp_enqueue_script(
		'consentdrop-widget',
		esc_url( $cdn_url ) . '/widget.js',
		array(),
		'1.0.0',
		array(
			'strategy'  => 'defer',
			'in_footer' => true,
		)
	);
}
add_action( 'wp_enqueue_scripts', 'consentdrop_enqueue_widget' );

/**
 * Add data-site-key and data-cdn-url attributes to the enqueued widget script.
 */
function consentdrop_add_script_attributes( $tag, $handle ) {
	if ( 'consentdrop-widget' !== $handle ) {
		return $tag;
	}

	$site_key = trim( (string) get_option( 'consentdrop_site_key', '' ) );
	$cdn_url  = untrailingslashit(
		trim( (string) get_option( 'consentdrop_cdn_url', CONSENTDROP_DEFAULT_CDN ) )
	);
	if ( empty( $cdn_url ) ) {
		$cdn_url = CONSENTDROP_DEFAULT_CDN;
	}

	$attrs = sprintf(
		' data-site-key="%s" data-cdn-url="%s"',
		esc_attr( $site_key ),
		esc_url( $cdn_url )
	);

	return str_replace( ' src=', $attrs . ' src=', $tag );
}
add_filter( 'script_loader_tag', 'consentdrop_add_script_attributes', 10, 2 );
