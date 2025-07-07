import React, { Suspense } from "react"

import ImageGallery from "@modules/products/components/image-gallery"
import ProductActions from "@modules/products/components/product-actions"
import ProductOnboardingCta from "@modules/products/components/product-onboarding-cta"
import ProductTabs from "@modules/products/components/product-tabs"
import RelatedProducts from "@modules/products/components/related-products"
import ProductInfo from "@modules/products/templates/product-info"
import SkeletonRelatedProducts from "@modules/skeletons/templates/skeleton-related-products"
import { notFound } from "next/navigation"
import ProductActionsWrapper from "./product-actions-wrapper"
import { HttpTypes } from "@medusajs/types"
import Divider from "@modules/common/components/divider"
import Review from "../components/review"
import Faq from "../components/faq"

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
}

const ProductTemplate: React.FC<ProductTemplateProps> = ({
  product,
  region,
  countryCode,
}) => {
  if (!product || !product.id) {
    return notFound()
  }
  console.log(product)
  return (
    <>
      <div className="max-w-screen-lg mx-auto px-4 py-8">
        <div className="text-gray-500 text-sm font-semibold mb-8">
          Accueil &gt; Products &gt; { product.categories?.[0].name } &gt; { product.title }
        </div>
        <div className="block md:flex gap-8">
          <div className="block relative mb-2 md:w-1/2">
            <span className="md:hidden bg-primary-70 px-4 py-1 rounded-full text-xs font-semibold text-white inline-block mb-4">En stock</span>
            <ImageGallery images={product?.images || []} />
          </div>
          <div className="mt-4 md:mt-8">
            <span className="hidden bg-primary-70 px-4 py-1 rounded-full text-xs font-semibold text-white md:inline-block mb-4">En stock</span>
            <ProductInfo product={ product } />
            <Suspense
              fallback={
                <ProductActions
                  disabled={true}
                  product={product}
                  region={region}
                />
              }
            >
              <ProductActionsWrapper id={product.id} region={region} />
            </Suspense>
          </div>
        </div>
      </div>
      <div className="py-8 bg-primary-20">
        <h2 className="text-2xl text-center font-bold">Description du produit</h2>
        <Divider className="my-8 border-body md:w-1/2 md:mx-auto"/>
        <div className="max-w-screen-lg mx-auto px-4">
          { product.description?.split("\n").map((paragraph, index) =>
            <p key={ index } className="my-3">{ paragraph }</p>
          ) }
          <Divider className="my-8 border-gray-500"/>
          <div className="md:flex md:justify-between">
            <div className="flex justify-around flex-1">
              <div className="text-center max-w-32 text-gray-500 flex-1">
                <svg className="h-10 w-10 mx-auto mb-2" viewBox="0 0 39 30" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0.419006 4.44289C0.419006 3.41947 0.760147 2.5453 1.44243 1.82037C2.12471 1.09545 2.97756 0.775627 4.00099 0.860912H25.6208C26.6442 0.775627 27.4971 1.09545 28.1794 1.82037C28.8616 2.5453 29.2028 3.41947 29.2028 4.44289V8.02488H31.6334C32.8274 8.02488 33.7656 8.4513 34.4478 9.30416L38.0298 13.7816C38.5415 14.4639 38.7974 15.2315 38.7974 16.0843V21.2015C38.7974 22.2249 38.4562 23.0777 37.774 23.76C37.0917 24.4423 36.2388 24.7834 35.2154 24.7834H34.0641C34.0641 26.148 33.595 27.278 32.6568 28.1735C31.7187 29.069 30.5674 29.5168 29.2028 29.5168C27.8382 29.5168 26.7082 29.069 25.8127 28.1735C24.9172 27.278 24.4695 26.148 24.4695 24.7834H12.4442C12.4442 25.6363 12.2097 26.4465 11.7406 27.2141C11.2716 27.9816 10.6746 28.5786 9.94964 29.0051C9.22471 29.4315 8.4145 29.6234 7.51901 29.5807C6.62351 29.5381 5.8133 29.3036 5.08838 28.8771C4.36345 28.4507 3.78778 27.8537 3.36135 27.0861C2.93492 26.3186 2.76435 25.4657 2.84964 24.5276C2.08207 24.2717 1.48507 23.8453 1.05865 23.2483C0.63222 22.6513 0.419006 21.969 0.419006 21.2015V4.44289ZM3.48928 22.2249C3.9157 21.5426 4.5127 20.9882 5.28027 20.5618C6.04784 20.1354 6.85805 19.9435 7.7109 19.9861C8.56375 20.0288 9.35264 20.2633 10.0776 20.6897C10.8025 21.1162 11.3782 21.6705 11.8046 22.3528H25.1091C25.5355 21.6705 26.0899 21.1162 26.7722 20.6897V4.44289C26.7722 4.10175 26.6656 3.80326 26.4523 3.5474C26.2391 3.29154 25.962 3.16362 25.6208 3.16362H4.00099C3.65985 3.16362 3.38267 3.29154 3.16946 3.5474C2.95624 3.80326 2.84964 4.10175 2.84964 4.44289V21.2015C2.84964 21.7132 3.06285 22.0543 3.48928 22.2249ZM29.2028 19.9222C30.0556 20.0075 30.8445 20.2633 31.5695 20.6897C32.2944 21.1162 32.8701 21.6705 33.2965 22.3528H35.2154C35.5565 22.3528 35.8337 22.2462 36.0469 22.033C36.2601 21.8198 36.3668 21.5426 36.3668 21.2015V16.0843C36.3668 15.7432 36.2815 15.4873 36.1109 15.3168L32.5289 10.8393C32.3583 10.5834 32.0598 10.4555 31.6334 10.4555H29.2028V19.9222ZM7.58297 22.3528C6.90069 22.3528 6.34633 22.5873 5.91991 23.0564C5.49348 23.5255 5.28027 24.1012 5.28027 24.7834C5.28027 25.4657 5.49348 26.0414 5.91991 26.5105C6.34633 26.9795 6.90069 27.2141 7.58297 27.2141C8.26525 27.2141 8.84093 26.9795 9.31 26.5105C9.77907 26.0414 10.0136 25.4657 10.0136 24.7834C10.0136 24.1012 9.77907 23.5255 9.31 23.0564C8.84093 22.5873 8.26525 22.3528 7.58297 22.3528ZM29.2028 22.3528C28.5205 22.3528 27.9448 22.5873 27.4758 23.0564C27.0067 23.5255 26.7722 24.1012 26.7722 24.7834C26.7722 25.4657 27.0067 26.0414 27.4758 26.5105C27.9448 26.9795 28.5205 27.2141 29.2028 27.2141C29.8851 27.2141 30.4607 26.9795 30.9298 26.5105C31.3989 26.0414 31.6334 25.4657 31.6334 24.7834C31.6334 24.1012 31.3989 23.5255 30.9298 23.0564C30.4607 22.5873 29.8851 22.3528 29.2028 22.3528Z"/>
                </svg>
                <span className="text-sm">Livraison gratuite Plus de 499 Dhs</span>
              </div>
              <div className="text-center max-w-32 text-gray-500 flex-1">
                <svg className="h-10 w-10 mx-auto mb-2" viewBox="0 0 40 39" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10.6081 35.9476C9.92581 35.9476 9.35014 35.7131 8.88107 35.244C8.412 34.7749 8.17746 34.2206 8.17746 33.5809C8.17746 32.9413 8.412 32.3869 8.88107 31.9179C9.35014 31.4488 9.92581 31.2143 10.6081 31.2143C11.2904 31.2143 11.8661 31.4488 12.3351 31.9179C12.8042 32.3869 13.0387 32.9413 13.0387 33.5809C13.0387 34.2206 12.8042 34.7749 12.3351 35.244C11.8661 35.7131 11.2904 35.9476 10.6081 35.9476ZM10.6081 38.3782C11.9727 38.3782 13.124 37.9092 14.0621 36.971C15.0003 36.0329 15.4694 34.9029 15.4694 33.5809C15.4694 32.259 15.0003 31.129 14.0621 30.1908C13.124 29.2527 11.9727 28.7836 10.6081 28.7836C9.24353 28.7836 8.09218 29.2527 7.15404 30.1908C6.2159 31.129 5.76815 32.259 5.8108 33.5809C5.85344 34.9029 6.32251 36.0329 7.218 36.971C8.1135 37.9092 9.24353 38.3782 10.6081 38.3782ZM29.7973 35.9476C29.115 35.9476 28.5393 35.7131 28.0703 35.244C27.6012 34.7749 27.3667 34.2206 27.3667 33.5809C27.3667 32.9413 27.6012 32.3869 28.0703 31.9179C28.5393 31.4488 29.115 31.2143 29.7973 31.2143C30.4796 31.2143 31.0552 31.4488 31.5243 31.9179C31.9934 32.3869 32.2279 32.9413 32.2279 33.5809C32.2279 34.2206 31.9934 34.7749 31.5243 35.244C31.0552 35.7131 30.4796 35.9476 29.7973 35.9476ZM29.7973 38.3782C31.1618 38.3782 32.3132 37.9092 33.2513 36.971C34.1895 36.0329 34.6585 34.9029 34.6585 33.5809C34.6585 32.259 34.1895 31.129 33.2513 30.1908C32.3132 29.2527 31.1618 28.7836 29.7973 28.7836C28.4327 28.7836 27.3027 29.2527 26.4072 30.1908C25.5117 31.129 25.0639 32.259 25.0639 33.5809C25.0639 34.9029 25.5117 36.0329 26.4072 36.971C27.3027 37.9092 28.4327 38.3782 29.7973 38.3782ZM1.26935 7.67553C1.52521 7.33439 1.82371 7.16382 2.16485 7.16382H38.2405C38.5817 7.16382 38.8802 7.31307 39.136 7.61157C39.3919 7.91007 39.4772 8.22989 39.3919 8.57103L35.8099 27.7602C35.7246 28.1014 35.5754 28.3572 35.3621 28.5278C35.1489 28.6984 34.8718 28.7836 34.5306 28.7836H5.87476C5.53362 28.7836 5.25644 28.6984 5.04323 28.5278C4.83002 28.3572 4.68077 28.1014 4.59548 27.7602L1.0135 8.57103C0.928214 8.22989 1.0135 7.93139 1.26935 7.67553ZM3.69999 9.59445L6.77026 26.353H33.6351L36.7054 9.59445H3.69999ZM15.4694 2.43049C15.9811 1.66292 16.6633 1.06592 17.5162 0.639496C18.3691 0.21307 19.2646 -0.000144958 20.2027 -0.000144958C21.1408 -0.000144958 22.0363 0.21307 22.8892 0.639496C23.742 1.06592 24.467 1.66292 25.0639 2.43049C26.0021 2.43049 26.8763 2.6437 27.6865 3.07013C28.4967 3.49655 29.2003 4.09355 29.7973 4.86112C30.5649 4.77583 31.3964 4.98904 32.2919 5.50076C33.1874 6.01247 33.9763 6.56682 34.6585 7.16382H29.7973C29.0297 7.16382 28.3901 6.86532 27.8784 6.26833C27.1961 5.2449 26.2153 4.73319 24.936 4.73319C24.1685 4.73319 23.5288 4.43469 23.0171 3.83769C22.3348 2.89956 21.3967 2.43049 20.2027 2.43049C19.0087 2.43049 18.0706 2.89956 17.3883 3.83769C16.8766 4.43469 16.1943 4.73319 15.3414 4.73319C14.7444 4.73319 14.1901 4.88244 13.6784 5.18094C13.1667 5.47943 12.7402 5.8419 12.3991 6.26833C12.2285 6.60947 12.0153 6.90796 11.7594 7.16382H8.17746C8.77446 6.56682 9.24353 6.1404 9.58467 5.88454C9.92581 5.62868 10.2243 5.33018 10.4802 4.98904C11.0772 4.13619 11.8021 3.49655 12.6549 3.07013C13.5078 2.6437 14.4033 2.43049 15.3414 2.43049H15.4694Z"/>
                </svg>

                <span className="text-sm">Retours faciles et gratuits</span>
              </div>
            </div>
            <Divider className="my-8 border-gray-500 md:hidden"/>
            <div className="flex justify-around flex-1">
              <div className="text-center max-w-32 text-gray-500 flex-1">
                <svg className="h-10 w-10 mx-auto mb-2" viewBox="0 0 30 36" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14.7973 2.43058C12.6651 2.43058 10.6609 2.96361 8.78465 4.02967C6.90837 5.09574 5.4372 6.54559 4.37113 8.37922C3.30507 10.2129 2.77203 12.1957 2.77203 14.3279V16.7585H5.20266C5.88495 16.7585 6.46062 16.993 6.92969 17.4621C7.39876 17.9312 7.63329 18.5069 7.63329 19.1891V26.3531C7.63329 27.0354 7.39876 27.6111 6.92969 28.0801C6.46062 28.5492 5.88495 28.7837 5.20266 28.7837H2.77203C2.08975 28.7837 1.5354 28.5492 1.10897 28.0801C0.682543 27.6111 0.46933 27.0354 0.46933 26.3531V14.3279C0.46933 11.7693 1.10897 9.38133 2.38825 7.16391C3.66753 4.94649 5.39456 3.19814 7.56933 1.91887C9.7441 0.639584 12.1534 -5.34058e-05 14.7973 -5.34058e-05C17.4411 -5.34058e-05 19.8504 0.639584 22.0252 1.91887C24.2 3.19814 25.9483 4.94649 27.2702 7.16391C28.5922 9.38133 29.2531 11.7693 29.2531 14.3279V28.7837C29.2531 30.4041 28.6561 31.8114 27.4621 33.0054C26.2681 34.1993 24.8609 34.7963 23.2405 34.7963H18.1234C17.8675 35.1375 17.5477 35.4147 17.1639 35.6279C16.7801 35.8411 16.375 35.9477 15.9486 35.9477H13.6459C12.9636 35.9477 12.3879 35.7132 11.9189 35.2441C11.4498 34.775 11.2153 34.2207 11.2153 33.581C11.2153 32.9414 11.4498 32.387 11.9189 31.918C12.3879 31.4489 12.9636 31.2144 13.6459 31.2144H15.9486C16.375 31.2144 16.7801 31.321 17.1639 31.5342C17.5477 31.7474 17.8675 32.0246 18.1234 32.3657H23.2405C24.1786 32.3657 25.0102 32.0246 25.7351 31.3423C26.46 30.66 26.8225 29.8072 26.8225 28.7837H24.3919C23.7096 28.7837 23.1339 28.5492 22.6648 28.0801C22.1958 27.6111 21.9612 27.0354 21.9612 26.3531V19.1891C21.9612 18.5069 22.1958 17.9312 22.6648 17.4621C23.1339 16.993 23.7096 16.7585 24.3919 16.7585H26.8225V14.3279C26.8225 12.1957 26.2894 10.2129 25.2234 8.37922C24.1573 6.54559 22.6861 5.09574 20.8099 4.02967C18.9336 2.96361 16.9294 2.43058 14.7973 2.43058Z"/>
                </svg>
                <span className="text-sm">Support Disponible Assistance 24/7</span>
              </div>
              <div className="text-center max-w-32 text-gray-500 flex-1">
                <svg className="h-10 w-10 mx-auto" viewBox="0 0 19 15" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.2505 5.75V11.875C18.2505 12.5712 17.9739 13.2389 17.4816 13.7312C16.9894 14.2234 16.3217 14.5 15.6255 14.5H3.37549C2.67929 14.5 2.01162 14.2234 1.51933 13.7312C1.02705 13.2389 0.750488 12.5712 0.750488 11.875V5.75H18.2505ZM14.7505 9.25H12.1255C11.8934 9.25 11.6709 9.34219 11.5068 9.50628C11.3427 9.67038 11.2505 9.89294 11.2505 10.125C11.2505 10.3571 11.3427 10.5796 11.5068 10.7437C11.6709 10.9078 11.8934 11 12.1255 11H14.7505C14.9826 11 15.2051 10.9078 15.3692 10.7437C15.5333 10.5796 15.6255 10.3571 15.6255 10.125C15.6255 9.89294 15.5333 9.67038 15.3692 9.50628C15.2051 9.34219 14.9826 9.25 14.7505 9.25ZM15.6255 0.5C16.3217 0.5 16.9894 0.776562 17.4816 1.26884C17.9739 1.76113 18.2505 2.42881 18.2505 3.125V4H0.750488V3.125C0.750488 2.42881 1.02705 1.76113 1.51933 1.26884C2.01162 0.776562 2.67929 0.5 3.37549 0.5H15.6255Z"/>
                </svg>
                <span className="text-sm">100 % Protégé</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Review productId={ product.id } reviews={ product.reviews }/>
      <Faq />
      <div
        className="max-w-screen-lg mx-auto py-8 px-2"
        data-testid="related-products-container"
      >
        <Suspense fallback={<SkeletonRelatedProducts />}>
          <RelatedProducts product={product} countryCode={countryCode} />
        </Suspense>
      </div>
    </>
    // <>
    //   <div
    //     className="content-container flex flex-col small:flex-row small:items-start py-6 relative"
    //     data-testid="product-container"
    //   >
    //     <div className="flex flex-col small:sticky small:top-48 small:py-0 small:max-w-[300px] w-full py-8 gap-y-6">
    //       <ProductInfo product={product} />
    //       <ProductTabs product={product} />
    //     </div>
    //     <div className="block w-full relative">
    //       <ImageGallery images={product?.images || []} />
    //     </div>
    //     <div className="flex flex-col small:sticky small:top-48 small:py-0 small:max-w-[300px] w-full py-8 gap-y-12">
          // <ProductOnboardingCta />
    //       <Suspense
    //         fallback={
              // <ProductActions
    //             disabled={true}
    //             product={product}
    //             region={region}
    //           />
    //         }
    //       >
    //         <ProductActionsWrapper id={product.id} region={region} />
    //       </Suspense>
    //     </div>
    //   </div>
    //   <div
    //     className="content-container my-16 small:my-32"
    //     data-testid="related-products-container"
    //   >
    //     <Suspense fallback={<SkeletonRelatedProducts />}>
    //       <RelatedProducts product={product} countryCode={countryCode} />
    //     </Suspense>
    //   </div>
    // </>
  )
}

export default ProductTemplate
