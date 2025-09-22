import React from 'react';
import styled from 'styled-components';
import { Shield, Zap, Star, Award } from 'lucide-react';

const Card = () => {
  return (
    <StyledWrapper>
      <div className="card">
        <div className="blue-line"></div>
        <div className="features-icons">
          <div className="feature-item">
            <div className="icon shield">
              <Shield size={20} strokeWidth={1.5} />
            </div>
            <span>أمان</span>
          </div>
          <div className="feature-item">
            <div className="icon lightning">
              <Zap size={20} strokeWidth={1.5} />
            </div>
            <span>سرعة</span>
          </div>
          <div className="feature-item">
            <div className="icon chart">
              <Star size={20} strokeWidth={1.5} />
            </div>
            <span>ثقة</span>
          </div>
          <div className="feature-item">
            <div className="icon medal">
              <Award size={20} strokeWidth={1.5} />
            </div>
            <span>جودة</span>
          </div>
        </div>
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  .card {
    padding: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 370px;
    height: 470px;
    min-width: 370px;
    max-width: 370px;
    min-height: 470px;
    max-height: 470px;
    background: #ffffff !important;
    background-color: #ffffff !important;
    border-radius: 1rem;
    box-shadow: rgba(50, 50, 93, 0.25) 0px 6px 12px -2px,
      rgba(0, 0, 0, 0.3) 0px 3px 7px -3px;
    transition: all ease-in-out 0.3s;
    margin: 0 auto;
    flex-shrink: 0;
    flex-grow: 0;
    position: relative;
  }

  .card:hover {
    background: #ffffff !important;
    background-color: #ffffff !important;
    box-shadow: rgba(0, 0, 0, 0.09) 0px 2px 1px, rgba(0, 0, 0, 0.09) 0px 4px 2px,
      rgba(0, 0, 0, 0.09) 0px 8px 4px, rgba(0, 0, 0, 0.09) 0px 16px 8px,
      rgba(0, 0, 0, 0.09) 0px 32px 16px;
  }

  .blue-line {
    position: absolute;
    bottom: 65px;
    left: 20px;
    right: 20px;
    height: 4px;
    background-color: #e5e7eb;
    border-radius: 2px;
    overflow: hidden;
  }

  .blue-line::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 0%;
    background-color: #5eead4;
    border-radius: 2px;
    animation: progressLoad 15s linear forwards;
  }

  .features-icons {
    position: absolute;
    bottom: 10px;
    left: 20px;
    right: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    direction: rtl;
  }

  .feature-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    flex: 1;
    opacity: 0;
    transform: scale(0);
  }

  .feature-item:nth-child(1) {
    animation: showIcon 0.5s ease-out forwards;
    animation-delay: 12s;
  }

  .feature-item:nth-child(2) {
    animation: showIcon 0.5s ease-out forwards;
    animation-delay: 9s;
  }

  .feature-item:nth-child(3) {
    animation: showIcon 0.5s ease-out forwards;
    animation-delay: 6s;
  }

  .feature-item:nth-child(4) {
    animation: showIcon 0.5s ease-out forwards;
    animation-delay: 3s;
  }

  .feature-item .icon {
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    cursor: pointer;
  }

  .feature-item .icon:hover {
    filter: brightness(1.2) drop-shadow(0 0 12px currentColor);
    transform: scale(1.05);
  }

  .feature-item:nth-child(1) .icon {
    color: #10b981; /* أخضر للأمان */
  }

  .feature-item:nth-child(1) .icon:hover::before {
    background: #10b981;
  }

  .feature-item:nth-child(1) .icon:hover {
    color: #059669;
  }

  .feature-item:nth-child(2) .icon {
    color: #f59e0b; /* برتقالي للسرعة */
  }

  .feature-item:nth-child(2) .icon:hover::before {
    background: #f59e0b;
  }

  .feature-item:nth-child(2) .icon:hover {
    color: #d97706;
  }

  .feature-item:nth-child(3) .icon {
    color: #3b82f6; /* أزرق للثقة */
  }

  .feature-item:nth-child(3) .icon:hover::before {
    background: #3b82f6;
  }

  .feature-item:nth-child(3) .icon:hover {
    color: #2563eb;
  }

  .feature-item:nth-child(4) .icon {
    color: #ef4444; /* أحمر للجودة */
  }

  .feature-item:nth-child(4) .icon:hover::before {
    background: #ef4444;
  }

  .feature-item:nth-child(4) .icon:hover {
    color: #dc2626;
  }

  .feature-item span {
    font-size: 12px;
    font-weight: 700;
    color: #374151;
    text-align: center;
    white-space: nowrap;
    font-family: 'Tajawal', Arial, sans-serif;
  }

  @keyframes progressLoad {
    0% {
      width: 0%;
    }
    100% {
      width: 100%;
    }
  }

  @keyframes showIcon {
    0% {
      opacity: 0;
      transform: scale(0);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes pulseGlow {
    0%, 100% {
      box-shadow: 0 0 0 0 currentColor;
    }
    50% {
      box-shadow: 0 0 0 4px transparent;
    }
  }

  .feature-item .icon:hover {
    animation: pulseGlow 1.5s infinite;
  }

  /* تأثير اللمس على الأجهزة المحمولة */
  @media (hover: none) and (pointer: coarse) {
    .feature-item .icon:active {
      transform: scale(1.08) rotate(1deg);
    }
  }
`;

export default Card;