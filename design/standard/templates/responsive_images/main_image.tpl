{* The main image of a page in a scope, as a screenshot in the digg.one style (stylesheets/exp_responsive_images.css,
   .exp-shot): the whole width of the column, a frame, rounded corners and a shadow, its caption below; it opens in
   the image view. Input: node - the node; attribute (optional) - the image attribute, default data_map.image.
   The alias shown is responsive_images.ini [LightboxSettings] ShotAlias. *}
{def $exp_shot_attribute = cond( and( is_set( $attribute ), $attribute ), $attribute, $node.data_map.image )}
{if $exp_shot_attribute.has_content}
<figure class="exp-shot">
    {attribute_view_gui attribute=$exp_shot_attribute image_class=ezini( 'LightboxSettings', 'ShotAlias', 'responsive_images.ini' )}
    {if and( is_set( $node.data_map.caption ), $node.data_map.caption.has_content )}
    <figcaption class="exp-shot-caption">{attribute_view_gui attribute=$node.data_map.caption}</figcaption>
    {/if}
</figure>
{/if}
{undef $exp_shot_attribute}
