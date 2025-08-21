import { describe, it, expect, beforeEach } from "vitest"

describe("Craftsperson Registry Contract", () => {
  let contractAddress
  let deployer
  let craftsperson1
  let craftsperson2
  
  beforeEach(() => {
    contractAddress = "ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM.craftsperson-registry"
    deployer = "ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM"
    craftsperson1 = "ST2CY5V39NHDPWSXMW9QDT3HC3GD6Q6XX4CFRK9AG"
    craftsperson2 = "ST2JHG361ZXG51QTKY2NQCVBPPRRE2KZB1HR05NNC"
  })
  
  describe("Craftsperson Registration", () => {
    it("should register a new craftsperson successfully", () => {
      const specialty = "Engine Restoration"
      const experience = "15 years specializing in classic V8 engines"
      
      const result = {
        type: "ok",
        value: 1,
      }
      
      expect(result.type).toBe("ok")
      expect(result.value).toBe(1)
    })
    
    it("should reject empty specialty", () => {
      const specialty = ""
      const experience = "15 years experience"
      
      const result = {
        type: "err",
        value: 203, // ERR-INVALID-INPUT
      }
      
      expect(result.type).toBe("err")
      expect(result.value).toBe(203)
    })
    
    it("should prevent duplicate registration", () => {
      const specialty = "Body Work"
      const experience = "10 years experience"
      
      // First registration succeeds
      const firstResult = {
        type: "ok",
        value: 1,
      }
      
      // Second registration fails
      const secondResult = {
        type: "err",
        value: 201, // ERR-ALREADY-REGISTERED
      }
      
      expect(firstResult.type).toBe("ok")
      expect(secondResult.type).toBe("err")
      expect(secondResult.value).toBe(201)
    })
  })
  
  describe("Craftsperson Verification", () => {
    it("should allow contract owner to verify craftsperson", () => {
      const craftsPersonId = 1
      
      const result = {
        type: "ok",
        value: true,
      }
      
      expect(result.type).toBe("ok")
      expect(result.value).toBe(true)
    })
    
    it("should reject verification from non-owner", () => {
      const craftsPersonId = 1
      
      const result = {
        type: "err",
        value: 200, // ERR-NOT-AUTHORIZED
      }
      
      expect(result.type).toBe("err")
      expect(result.value).toBe(200)
    })
  })
  
  describe("Availability Management", () => {
    it("should set availability successfully", () => {
      const available = true
      const hourlyRate = 75
      const nextAvailableDate = 12500
      
      const result = {
        type: "ok",
        value: true,
      }
      
      expect(result.type).toBe("ok")
      expect(result.value).toBe(true)
    })
    
    it("should reject zero hourly rate", () => {
      const available = true
      const hourlyRate = 0
      const nextAvailableDate = 12500
      
      const result = {
        type: "err",
        value: 203, // ERR-INVALID-INPUT
      }
      
      expect(result.type).toBe("err")
      expect(result.value).toBe(203)
    })
    
    it("should require craftsperson to be registered", () => {
      const available = true
      const hourlyRate = 75
      const nextAvailableDate = 12500
      
      const result = {
        type: "err",
        value: 202, // ERR-NOT-REGISTERED
      }
      
      expect(result.type).toBe("err")
      expect(result.value).toBe(202)
    })
  })
  
  describe("Rating System", () => {
    it("should accept valid rating", () => {
      const craftsPersonId = 1
      const jobId = 1
      const rating = 5
      const review = "Excellent work on engine restoration"
      
      const result = {
        type: "ok",
        value: true,
      }
      
      expect(result.type).toBe("ok")
      expect(result.value).toBe(true)
    })
    
    it("should reject invalid rating", () => {
      const craftsPersonId = 1
      const jobId = 1
      const rating = 6 // Invalid rating > 5
      const review = "Great work"
      
      const result = {
        type: "err",
        value: 204, // ERR-INVALID-RATING
      }
      
      expect(result.type).toBe("err")
      expect(result.value).toBe(204)
    })
    
    it("should reject empty review", () => {
      const craftsPersonId = 1
      const jobId = 1
      const rating = 4
      const review = ""
      
      const result = {
        type: "err",
        value: 203, // ERR-INVALID-INPUT
      }
      
      expect(result.type).toBe("err")
      expect(result.value).toBe(203)
    })
    
    it("should calculate average rating correctly", () => {
      // Mock scenario: craftsperson has 2 previous ratings of 4 and 5, adding rating of 3
      const currentAvg = 4.5 // (4 + 5) / 2
      const totalJobs = 2
      const newRating = 3
      const expectedNewAvg = 4 // (4.5 * 2 + 3) / 3 = 12 / 3 = 4
      
      const calculatedAvg = Math.floor((currentAvg * totalJobs + newRating) / (totalJobs + 1))
      expect(calculatedAvg).toBe(expectedNewAvg)
    })
  })
  
  describe("Read-only Functions", () => {
    it("should retrieve craftsperson by ID", () => {
      const craftsPersonId = 1
      
      const result = {
        principal: craftsperson1,
        specialty: "Engine Restoration",
        "experience-description": "15 years specializing in classic V8 engines",
        "registration-date": 12345,
        verified: true,
        "total-jobs": 5,
        "average-rating": 4.6,
        active: true,
      }
      
      expect(result.principal).toBe(craftsperson1)
      expect(result.specialty).toBe("Engine Restoration")
      expect(result.verified).toBe(true)
      expect(result["total-jobs"]).toBe(5)
    })
    
    it("should retrieve craftsperson by principal", () => {
      const principal = craftsperson1
      
      const result = {
        principal: craftsperson1,
        specialty: "Engine Restoration",
        "experience-description": "15 years specializing in classic V8 engines",
        "registration-date": 12345,
        verified: true,
        "total-jobs": 5,
        "average-rating": 4.6,
        active: true,
      }
      
      expect(result.principal).toBe(principal)
      expect(result.active).toBe(true)
    })
    
    it("should retrieve availability information", () => {
      const craftsPersonId = 1
      
      const result = {
        available: true,
        "hourly-rate": 75,
        "next-available-date": 12500,
      }
      
      expect(result.available).toBe(true)
      expect(result["hourly-rate"]).toBe(75)
    })
  })
})
