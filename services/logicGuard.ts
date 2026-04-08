
/**
 * Atelier Nova | Logic Guard
 * Centralized business logic validation for technical state transitions.
 * Enhanced for 2026 Luxury Industry Pain Points.
 */

import { OrderStatus, FabricType, GarmentType } from '../types';

const STATUS_HIERARCHY: Record<OrderStatus, number> = {
  'Draft': 0,
  'Sampling': 1,
  'Production': 2,
  'Shipped': 3
};

export const LogicGuard = {
  /**
   * Prevents "State Skipping" vulnerabilities.
   * Ensures an order can only move to the next logical phase.
   */
  isValidStatusTransition: (current: OrderStatus, next: OrderStatus): boolean => {
    const currentIndex = STATUS_HIERARCHY[current];
    const nextIndex = STATUS_HIERARCHY[next];
    
    // Rule: Cannot skip states (e.g., Draft -> Production)
    if (nextIndex > currentIndex + 1) return false;
    
    // Rule: Cannot go backwards once in Production (Industrial Lock)
    if (nextIndex < currentIndex && currentIndex >= 2) return false;
    
    return nextIndex === currentIndex + 1 || nextIndex === currentIndex;
  },

  /**
   * Enterprise Feature: Constructibility Check
   * Validates if a specific silhouette (e.g. Balenciaga Sack) is structurally 
   * feasible with a specific fabric (e.g. Lightweight Chiffon).
   */
  isConstructible: (garment: GarmentType, fabric: FabricType, fit: string): { valid: boolean; reason?: string } => {
    // Logic: Architectural silhouettes require structural fabrics
    const structuralFabrics = ['Atiku Premium', 'Aso Oke (Traditional)', 'Double Satin', 'Gabardine', 'Heavy Silk Crepe'];
    const architecturalGarments = ['Agbada', 'Tailored Suit', 'Trench Coat', 'Structural Gown'];
    
    if (architecturalGarments.includes(garment) && !structuralFabrics.includes(fabric) && fit === 'Structural') {
      return { 
        valid: false, 
        reason: "SILHOUETTE COLLAPSE RISK: Selected fabric lacks structural integrity for architectural volume." 
      };
    }
    
    return { valid: true };
  },

  /**
   * Enterprise Feature: Circularity & Wash Tracking
   * Stella McCartney Requirement: Functional life cycle monitoring for tech fabrics.
   */
  getLifeCycleWashes: (fabric: FabricType): number => {
    if (fabric.includes('Pure Tech')) return 30; // Carbon-capturing tech fades
    if (fabric.includes('Silk')) return 15; // Natural fiber wear
    if (fabric.includes('Cotton')) return 50;
    return 40;
  },

  /**
   * Prevents "Privilege Escalation" in production priority.
   */
  canSetHighPriority: (userRole: string, budgetLimit: number): boolean => {
    return userRole === 'ADMIN' || budgetLimit > 5000;
  }
};
