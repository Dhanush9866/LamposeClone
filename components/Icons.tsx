import React from 'react';
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

interface IconProps {
  size?: number;
  color?: string;
  fill?: string;
  strokeWidth?: number;
  style?: any;
}

export const Home: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="home" size={size} color={color} style={style} />
);

export const Search: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="search" size={size} color={color} style={style} />
);

export const Heart: React.FC<IconProps> = ({ size = 20, color = '#000', fill = 'transparent', style }) => {
  const isFilled = fill && fill !== 'transparent' && fill !== 'none';
  return (
    <Ionicons
      name={isFilled ? 'heart' : 'heart-outline'}
      size={size}
      color={isFilled ? fill : color}
      style={style}
    />
  );
};

export const Star: React.FC<IconProps> = ({ size = 20, color = '#F59E0B', style }) => (
  <Ionicons name="star" size={size} color={color} style={style} />
);

export const MapPin: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="map-pin" size={size} color={color} style={style} />
);

export const SlidersHorizontal: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="sliders" size={size} color={color} style={style} />
);

export const Wifi: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="wifi" size={size} color={color} style={style} />
);

export const Utensils: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <MaterialCommunityIcons name="silverware-fork-knife" size={size} color={color} style={style} />
);

export const Wind: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <MaterialCommunityIcons name="air-conditioner" size={size} color={color} style={style} />
);

export const Car: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Ionicons name="car-outline" size={size} color={color} style={style} />
);

export const ShieldCheck: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Ionicons name="shield-checkmark-outline" size={size} color={color} style={style} />
);

export const Zap: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="zap" size={size} color={color} style={style} />
);

export const Shirt: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <MaterialCommunityIcons name="washing-machine" size={size} color={color} style={style} />
);

export const Tv: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="tv" size={size} color={color} style={style} />
);

export const Sparkles: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Ionicons name="sparkles-outline" size={size} color={color} style={style} />
);

export const Lock: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="lock" size={size} color={color} style={style} />
);

export const Dumbbell: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Ionicons name="barbell-outline" size={size} color={color} style={style} />
);

export const BookOpen: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="book-open" size={size} color={color} style={style} />
);

export const ChevronRight: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="chevron-right" size={size} color={color} style={style} />
);

export const ArrowLeft: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="arrow-left" size={size} color={color} style={style} />
);

export const X: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="x" size={size} color={color} style={style} />
);

export const RotateCcw: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="rotate-ccw" size={size} color={color} style={style} />
);

export const Check: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="check" size={size} color={color} style={style} />
);

export const CheckCircle: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="check-circle" size={size} color={color} style={style} />
);

export const CheckCircle2: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="check-circle" size={size} color={color} style={style} />
);

export const AlertCircle: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="alert-circle" size={size} color={color} style={style} />
);

export const Phone: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="phone" size={size} color={color} style={style} />
);

export const MessageSquare: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="message-square" size={size} color={color} style={style} />
);

export const Clock: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="clock" size={size} color={color} style={style} />
);

export const BookmarkX: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="bookmark" size={size} color={color} style={style} />
);

export const SearchX: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="search" size={size} color={color} style={style} />
);

export const Building2: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="briefcase" size={size} color={color} style={style} />
);

export const DoorClosed: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Ionicons name="key-outline" size={size} color={color} style={style} />
);

export const Bed: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Ionicons name="bed-outline" size={size} color={color} style={style} />
);

export const User: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="user" size={size} color={color} style={style} />
);

export const Trash2: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="trash-2" size={size} color={color} style={style} />
);

export const Database: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="database" size={size} color={color} style={style} />
);

export const Building: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="briefcase" size={size} color={color} style={style} />
);

export const HelpCircle: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="help-circle" size={size} color={color} style={style} />
);

export const PhoneCall: React.FC<IconProps> = ({ size = 20, color = '#000', style }) => (
  <Feather name="phone-call" size={size} color={color} style={style} />
);

