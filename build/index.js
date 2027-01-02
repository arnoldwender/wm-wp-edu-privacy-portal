/**
 * Gutenberg block editor source for wm-edu-privacy-portal.
 *
 * Uses WordPress core globals — zero external CDN or npm build dependencies.
 */
( function ( wp ) {
	'use strict';

	var registerBlockType = wp.blocks.registerBlockType;
	var el = wp.element.createElement;
	var Fragment = wp.element.Fragment;
	var __ = wp.i18n.__;
	var useBlockProps = wp.blockEditor.useBlockProps;
	var InspectorControls = wp.blockEditor.InspectorControls;
	var PanelBody = wp.components.PanelBody;
	var TextControl = wp.components.TextControl;
	var TextareaControl = wp.components.TextareaControl;
	var SelectControl = wp.components.SelectControl;
	var ServerSideRender = wp.serverSideRender;

	registerBlockType( 'wm/edu-consent-form', {
		title: __( 'Schul-Einwilligungsformular', 'wm-edu-privacy-portal' ),
		description: __( 'Double-Opt-In Formular für Erziehungsberechtigte zum Erteilen, Bestätigen und Widerrufen von Einwilligungen.', 'wm-edu-privacy-portal' ),
		category: 'widgets',
		icon: 'forms',
		attributes: {},
		supports: { html: false, align: [ 'wide', 'full' ] },
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var blockProps = useBlockProps();
			return el(
				Fragment,
				null,
				el(
					'div',
					blockProps,
					el( ServerSideRender, { block: 'wm/edu-consent-form', attributes: attributes } )
				)
			);
		},
		save: function () { return null; },
	} );

	registerBlockType( 'wm/edu-consent-gate', {
		title: __( 'Eltern-Einwilligung prüfen', 'wm-edu-privacy-portal' ),
		description: __( 'Prüft den letzten Eintrag einer Schüler-ID im hash-verketteten Einwilligungsregister.', 'wm-edu-privacy-portal' ),
		category: 'widgets',
		icon: 'yes-alt',
		attributes: {
		    "type": {
		        "type": "string",
		        "default": ""
		    }
		},
		supports: { html: false, align: [ 'wide', 'full' ] },
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var blockProps = useBlockProps();
			return el(
				Fragment,
				null,
				el(
					InspectorControls,
					null,
					el(
						PanelBody,
						{ title: __( 'Block-Einstellungen', 'wm-edu-privacy-portal' ), initialOpen: true },
						el( TextControl, {
							label: __( 'Einwilligungsart (Slug, optional)', 'wm-edu-privacy-portal' ),
							value: attributes['type'] || '',
							onChange: function ( v ) { var next = {}; next['type'] = v; setAttributes( next ); },
						} )
					)
				),
				el(
					'div',
					blockProps,
					el( ServerSideRender, { block: 'wm/edu-consent-gate', attributes: attributes } )
				)
			);
		},
		save: function () { return null; },
	} );

	registerBlockType( 'wm/edu-pii-sanitizer', {
		title: __( 'PII-Pseudonymisierung (Demo)', 'wm-edu-privacy-portal' ),
		description: __( 'Demo zur Ersetzung von Datumsangaben und Klassenbezeichnungen durch Platzhalter.', 'wm-edu-privacy-portal' ),
		category: 'widgets',
		icon: 'lock',
		attributes: {},
		supports: { html: false, align: [ 'wide', 'full' ] },
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var blockProps = useBlockProps();
			return el(
				Fragment,
				null,
				el(
					'div',
					blockProps,
					el( ServerSideRender, { block: 'wm/edu-pii-sanitizer', attributes: attributes } )
				)
			);
		},
		save: function () { return null; },
	} );
} )( window.wp );
