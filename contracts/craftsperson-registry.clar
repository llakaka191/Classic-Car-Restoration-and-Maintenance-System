;; Craftsperson Registry Contract
;; Manages qualified restoration professionals and their credentials

;; Constants
(define-constant CONTRACT-OWNER tx-sender)
(define-constant ERR-NOT-AUTHORIZED (err u200))
(define-constant ERR-ALREADY-REGISTERED (err u201))
(define-constant ERR-NOT-REGISTERED (err u202))
(define-constant ERR-INVALID-INPUT (err u203))
(define-constant ERR-INVALID-RATING (err u204))

;; Data Variables
(define-data-var next-craftsperson-id uint u1)

;; Data Maps
(define-map craftspeople
  { craftsperson-id: uint }
  {
    principal: principal,
    specialty: (string-ascii 50),
    experience-description: (string-ascii 200),
    registration-date: uint,
    verified: bool,
    total-jobs: uint,
    average-rating: uint,
    active: bool
  }
)

(define-map principal-to-id
  { craftsperson: principal }
  { craftsperson-id: uint }
)

(define-map job-ratings
  { craftsperson-id: uint, job-id: uint }
  {
    rating: uint,
    review: (string-ascii 200),
    reviewer: principal,
    timestamp: uint
  }
)

(define-map craftsperson-availability
  { craftsperson-id: uint }
  {
    available: bool,
    hourly-rate: uint,
    next-available-date: uint
  }
)

;; Private Functions
(define-private (is-valid-rating (rating uint))
  (and (>= rating u1) (<= rating u5))
)

(define-private (calculate-new-average (current-avg uint) (total-jobs uint) (new-rating uint))
  (if (is-eq total-jobs u0)
    new-rating
    (/ (+ (* current-avg total-jobs) new-rating) (+ total-jobs u1))
  )
)

;; Public Functions
(define-public (register-craftsperson (specialty (string-ascii 50)) (experience-description (string-ascii 200)))
  (let
    (
      (craftsperson-id (var-get next-craftsperson-id))
    )
    (asserts! (> (len specialty) u0) ERR-INVALID-INPUT)
    (asserts! (> (len experience-description) u0) ERR-INVALID-INPUT)
    (asserts! (is-none (map-get? principal-to-id { craftsperson: tx-sender })) ERR-ALREADY-REGISTERED)

    (map-set craftspeople
      { craftsperson-id: craftsperson-id }
      {
        principal: tx-sender,
        specialty: specialty,
        experience-description: experience-description,
        registration-date: block-height,
        verified: false,
        total-jobs: u0,
        average-rating: u0,
        active: true
      }
    )

    (map-set principal-to-id { craftsperson: tx-sender } { craftsperson-id: craftsperson-id })
    (var-set next-craftsperson-id (+ craftsperson-id u1))

    (ok craftsperson-id)
  )
)

(define-public (verify-craftsperson (craftsperson-id uint))
  (let
    (
      (craftsperson-data (unwrap! (map-get? craftspeople { craftsperson-id: craftsperson-id }) ERR-NOT-REGISTERED))
    )
    (asserts! (is-eq tx-sender CONTRACT-OWNER) ERR-NOT-AUTHORIZED)

    (map-set craftspeople
      { craftsperson-id: craftsperson-id }
      (merge craftsperson-data { verified: true })
    )

    (ok true)
  )
)

(define-public (set-availability (available bool) (hourly-rate uint) (next-available-date uint))
  (let
    (
      (craftsperson-ref (unwrap! (map-get? principal-to-id { craftsperson: tx-sender }) ERR-NOT-REGISTERED))
      (craftsperson-id (get craftsperson-id craftsperson-ref))
    )
    (asserts! (> hourly-rate u0) ERR-INVALID-INPUT)

    (map-set craftsperson-availability
      { craftsperson-id: craftsperson-id }
      {
        available: available,
        hourly-rate: hourly-rate,
        next-available-date: next-available-date
      }
    )

    (ok true)
  )
)

(define-public (rate-craftsperson (craftsperson-id uint) (job-id uint) (rating uint) (review (string-ascii 200)))
  (let
    (
      (craftsperson-data (unwrap! (map-get? craftspeople { craftsperson-id: craftsperson-id }) ERR-NOT-REGISTERED))
      (current-avg (get average-rating craftsperson-data))
      (total-jobs (get total-jobs craftsperson-data))
      (new-avg (calculate-new-average current-avg total-jobs rating))
    )
    (asserts! (is-valid-rating rating) ERR-INVALID-RATING)
    (asserts! (> (len review) u0) ERR-INVALID-INPUT)

    (map-set job-ratings
      { craftsperson-id: craftsperson-id, job-id: job-id }
      {
        rating: rating,
        review: review,
        reviewer: tx-sender,
        timestamp: block-height
      }
    )

    (map-set craftspeople
      { craftsperson-id: craftsperson-id }
      (merge craftsperson-data
        {
          total-jobs: (+ total-jobs u1),
          average-rating: new-avg
        }
      )
    )

    (ok true)
  )
)

;; Read-only Functions
(define-read-only (get-craftsperson (craftsperson-id uint))
  (map-get? craftspeople { craftsperson-id: craftsperson-id })
)

(define-read-only (get-craftsperson-by-principal (craftsperson principal))
  (match (map-get? principal-to-id { craftsperson: craftsperson })
    craftsperson-ref (map-get? craftspeople { craftsperson-id: (get craftsperson-id craftsperson-ref) })
    none
  )
)

(define-read-only (get-availability (craftsperson-id uint))
  (map-get? craftsperson-availability { craftsperson-id: craftsperson-id })
)

(define-read-only (get-job-rating (craftsperson-id uint) (job-id uint))
  (map-get? job-ratings { craftsperson-id: craftsperson-id, job-id: job-id })
)

(define-read-only (get-next-craftsperson-id)
  (var-get next-craftsperson-id)
)
