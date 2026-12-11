<?php /* #?ini charset="utf-8"?

[LightboxSettings]
# enabled: images in a scope open in the image view; disabled: the templates add nothing and pages are unchanged
Enabled=enabled

# The image alias the view opens (original: the uploaded image; any alias of image.ini works)
ImageAlias=original

# The image alias a page's main image is shown in, as a screenshot across the column
# (templates/responsive_images/main_image.tpl, .exp-shot)
ShotAlias=large

# Where images open in the view. A page is a scope when its node is one of Subtrees[] or below one of them, or
# when AllFullViews=enabled. The template that renders the full view marks it with
# {include uri='design:responsive_images/scope_attributes.tpl' node=$node}.
AllFullViews=disabled
Subtrees[]

# Images that never open in the view, as CSS selectors matched against the image (logos, author photos, icons)
ExcludeSelectors[]
ExcludeSelectors[]=.no-lightbox img
ExcludeSelectors[]=img.no-lightbox

# Labels (screen readers and the close button)
CloseLabel=Close
DialogLabel=Image
OpenLabel=Open the larger image

*/ ?>
