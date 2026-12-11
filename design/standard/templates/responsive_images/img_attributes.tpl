{* The attribute that gives an image its larger version for the image view, written inside the <img> tag:
   <img src=... {include uri='design:responsive_images/img_attributes.tpl' attribute=$attribute} />
   Input: attribute - the ezimage attribute. The alias is responsive_images.ini [LightboxSettings] ImageAlias.
   Only the attribute is written; the JavaScript opens it only inside a scope (scope_attributes.tpl). *}{if and( ezini( 'LightboxSettings', 'Enabled', 'responsive_images.ini' )|eq( 'enabled' ), is_set( $attribute ), $attribute.content.is_valid )}{def $exp_lb_image = $attribute.content[ezini( 'LightboxSettings', 'ImageAlias', 'responsive_images.ini' )]}{if and( $exp_lb_image, $exp_lb_image.url )} data-exp-lightbox-src={$exp_lb_image.url|ezroot}{/if}{undef $exp_lb_image}{/if}
