import { BookIcon, TagIcon, UserIcon, PackageIcon, FolderIcon, ImageIcon, DocumentsIcon, LinkIcon } from '@sanity/icons' // or any other icon lib


const getSubCategoryList = (parentId, S) =>
  S.documentList()
    .title('Subcategories')
    .filter('_type == "productCategory" && parent._ref == $parentId')
    .params({ parentId })
    .child((subCategoryId) =>
      S.list()
        .title('Manage Subcategory')
        .items([
          S.listItem()
            .title('Edit Subcategory')
            .icon(TagIcon)
            .child(
              S.document()
                .schemaType('productCategory')
                .documentId(subCategoryId)
            ),
          S.listItem()
            .title('Subcategories')
            .icon(FolderIcon)
            .child(getSubCategoryList(subCategoryId, S)) // 👈 recursion
        ])
    );


export const structure = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Pages')
        .icon(DocumentsIcon)
        .child(
          S.list()
            .title('Pages')
            .items([
              S.listItem()
                .title('All Pages')
                .icon(DocumentsIcon)
                .child(S.documentTypeList('page').title('All Pages')),
              S.listItem()
                .title('Website Pages')
                .icon(DocumentsIcon)
                .child(
                  S.documentList()
                    .title('Website Pages')
                    .schemaType('page')
                    .filter('_type == "page" && pageType == "system"')
                ),
              S.listItem()
                .title('Custom Pages')
                .icon(DocumentsIcon)
                .child(
                  S.documentList()
                    .title('Custom Pages')
                    .schemaType('page')
                    .filter('_type == "page" && pageType != "system"')
                ),
            ])
        ),

      S.divider(),

      S.listItem()
        .title('Blog')
        .icon(BookIcon)
        .child(
          S.list()
            .title('Blog')
            .items([
              S.documentTypeListItem('post').title('Posts').icon(BookIcon),
            ])
        ),

      S.divider(),

      S.listItem()
        .title('Products')
        .icon(PackageIcon)
        .child(
          S.list()
            .title('Products')
            .items([
              S.documentTypeListItem('product').title('All Products').icon(PackageIcon),
            ])
        ),

      S.listItem()
        .title('Product Categories')
        .icon(FolderIcon)
        .child(
          S.documentList()
            .title('Parent Categories')
            .filter('_type == "productCategory" && !defined(parent)')
            .child((documentId) =>
              S.list()
                .title('Manage Category')
                .items([
                  S.listItem()
                    .title('Edit Category')
                    .icon(TagIcon)
                    .child(
                      S.document()
                        .schemaType('productCategory')
                        .documentId(documentId)
                    ),
                  S.listItem()
                    .title('Subcategories')
                    .icon(FolderIcon)
                    .child(getSubCategoryList(documentId, S)),
                ])
            )
        ),

      S.divider(),

      S.listItem()
        .title('Page SEO (legacy)')
        .icon(TagIcon)
        .child(S.documentTypeList('siteSeo').title('Page SEO (legacy)')),

      S.divider(),

      // ✅ Site Banners section
      S.listItem()
        .title('Site Banners')
        .icon(ImageIcon)
        .child(
          S.documentTypeList('siteBanner')
            .title('Site Banners')
        ),

      S.divider(),

      // ✅ Redirects (301 / 308 / 302 / 307 / 410)
      S.listItem()
        .title('Redirects')
        .icon(LinkIcon)
        .child(S.documentTypeList('redirect').title('Redirects')),

      S.divider(),

      ...S.documentTypeListItems().filter(
        (item) =>
          !['post', 'product', 'productCategory', 'siteBanner', 'siteSeo', 'page', 'redirect'].includes(item.getId())
      ),
    ]);