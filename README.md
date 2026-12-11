# 7x Responsive Images (sevenx_responsive_images)

Content images on an Exponential site open in a larger, responsive image view over the page: digg.one's lightbox,
packaged as an extension and driven by settings.

- A click or tap on an image opens its larger version; a click or tap on the open image switches between "fit the
  screen" and full size, and phones pinch-zoom as usual.
- Closes with the close button, a click or tap outside the image, or Escape; the focus goes back to the image link.
- The dialog is `aria-modal` and keeps the focus inside. Image links are ordinary links: keyboard reachable, and
  without JavaScript they open the image itself.
- Light and dark mode: `html[data-exp-theme="dark"]`, else the visitor's system setting.
- A page's main image can be shown as a screenshot across the column, with a frame, rounded corners and a shadow.
- No inline CSS: everything is in `design/standard/stylesheets/exp_responsive_images.css`.

Requirements: Exponential 6, PHP 8.0 or later.

## Install with Composer

```bash
composer require se7enxweb/sevenx_responsive_images
```

The Exponential legacy installer puts the extension in `extension/sevenx_responsive_images`.

## Enable it

1. Activate the extension for the siteaccess that shows your site, in
   `settings/siteaccess/<siteaccess>/site.ini.append.php`:

   ```ini
   [ExtensionSettings]
   ActiveAccessExtensions[]=sevenx_responsive_images
   ```

   (or for every siteaccess with `ActiveExtensions[]=sevenx_responsive_images` in `settings/override/site.ini.append.php`).

2. Add the stylesheet **at the end** of the site's own stylesheet list, in the siteaccess's
   `design.ini.append.php`:

   ```ini
   [StylesheetSettings]
   CSSFileList[]=exp_responsive_images.css
   ```

   The extension does not add it itself, on purpose: an extension's `CSSFileList[]` entries come before the site's,
   and in a packed bundle (ezjscore) a stylesheet placed before one that starts with `@import` breaks that import
   (web fonts, for example). Last in the site's list is always safe. The script is added by the extension
   (`JavaScriptList[]=exp_responsive_images.js`).

3. Mark where images open and which images have a larger version, in your design's templates:
   - in the full view template, inside the start tag of the content element:
     `<div class="content-view-full"{include uri='design:responsive_images/scope_attributes.tpl' node=$node}>`
     or, for the whole site with `AllFullViews=enabled`, once in the pagelayout around `{$module_result.content}`:
     `<div class="container"{include uri='design:responsive_images/scope_attributes.tpl'}>`
   - in the image datatype view (`content/datatype/view/ezimage.tpl`), inside the `<img>` tag:
     `{include uri='design:responsive_images/img_attributes.tpl' attribute=$attribute}`
   - for a page's main image as a screenshot across the column, where the main image goes:
     `{include uri='design:responsive_images/main_image.tpl' node=$node}`

4. Clear the caches (INI, design base, template override, template, template block, ezjscore packer) and restart the
   application server (PHP-FPM or Exponential Velocity) so the new extension and settings are read.

## Settings: responsive_images.ini [LightboxSettings]

Override them in `settings/siteaccess/<siteaccess>/responsive_images.ini.append.php`.

| Setting | Default | Meaning |
|---|---|---|
| `Enabled` | `enabled` | `disabled`: the templates write nothing, pages are unchanged |
| `ImageAlias` | `original` | the image alias the view opens |
| `ShotAlias` | `large` | the alias of a page's main image shown across the column (`main_image.tpl`) |
| `AllFullViews` | `disabled` | `enabled`: every page whose template includes `scope_attributes.tpl` is a scope |
| `Subtrees[]` | empty | node ids: a page at or below one of them is a scope |
| `ShotSubtrees[]` | empty | node ids: the main image of a page at or below one of them is shown with `main_image.tpl` |
| `ExcludeSelectors[]` | `.no-lightbox img`, `img.no-lightbox` | images that never open in the view |
| `CloseLabel`, `DialogLabel`, `OpenLabel` | `Close`, `Image`, `Open the larger image` | labels |

## Use your design's colors

The screenshot frame reads four custom properties. Set them in your own stylesheet to your design tokens:

```css
:root {
  --exp-shot-border: var(--my-border);
  --exp-shot-radius: var(--my-radius-sm);
  --exp-shot-shadow: var(--my-shadow-sm);
  --exp-shot-caption: var(--my-text-muted);
}
```

## License

GNU General Public License v2.0 or (at your option) any later version. See LICENSE.

The image view comes from sevenx_diggclone (digg.one), GPL-2.0-or-later, by 7x.
