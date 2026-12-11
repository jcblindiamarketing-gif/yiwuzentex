import { blockContentType } from './blockContentType'
import { postType } from './postType'
import { productCategory } from './productCategory'
import { productType } from './product'
import { exhibitionType } from './exhibitionType'
import { siteBanner } from './assetContentType'
import { blogCategoryType } from './blogCategoryType'
import { siteSeoType } from './siteSeoType'
import { pageType } from './page/pageType'
import { pageSectionTypes } from './page/pageSections'
import { redirectType } from './redirectType'

export const schema = {
  types: [
    blockContentType,
    postType,
    productCategory,
    productType,
    exhibitionType,
    siteBanner,
    blogCategoryType,
    siteSeoType,
    pageType,
    ...pageSectionTypes,
    redirectType,
  ],
}