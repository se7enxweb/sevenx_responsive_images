<?php /* #?ini charset="utf-8"?

[ExtensionSettings]
DesignExtensions[]=sevenx_responsive_images

# The image view's script, loaded by the pagelayout's JavaScriptList loop (ezjscore packer).
# Its stylesheet, stylesheets/exp_responsive_images.css, is NOT added here: an extension's list comes before the
# site's, and in a packed bundle it would then precede a site stylesheet that starts with @import, which browsers
# ignore unless it is first (the site's web fonts were lost). Add it at the END of the site's own list instead:
#   [StylesheetSettings]
#   CSSFileList[]=exp_responsive_images.css
[JavaScriptSettings]
JavaScriptList[]=exp_responsive_images.js

*/ ?>
