import { ApiManager } from "./ApiManager";

const ApiReview = {
  getProductReviewsApi: (productId, params) =>
    ApiManager.get(`/product/${encodeURIComponent(productId)}/reviews`, { params }),
  getReviewsForAdminApi: (params) => ApiManager.get("/reviews/admin", { params }),
  approveReviewAdminApi: (reviewId) =>
    ApiManager.patch(`/reviews/admin/${encodeURIComponent(reviewId)}/approve`, {}),
  deleteReviewAdminApi: (reviewId) => ApiManager.delete(`/reviews/admin/${encodeURIComponent(reviewId)}`),
  getReviewEligibilityApi: (productId) =>
    ApiManager.get(`/product/${encodeURIComponent(productId)}/review-eligibility`),
  saveProductReviewApi: (productId, review) =>
    ApiManager.post(`/product/${encodeURIComponent(productId)}/reviews`, review),
};

export default ApiReview;
