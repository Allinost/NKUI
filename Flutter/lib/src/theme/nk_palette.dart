import 'package:flutter/material.dart';
import '../tokens/colors.dart';

/// Theme-aware color palette matching Vue3 / runtime CSS custom properties.
class NKPalette {
  final Color primary;
  final Color primaryHover;
  final Color onPrimary;
  final Color success;
  final Color onSuccess;
  final Color warning;
  final Color onWarning;
  final Color error;
  final Color onError;
  final Color info;
  final Color onInfo;
  final Color accent;
  final Color onAccent;
  final Color neutral0;
  final Color neutral50;
  final Color neutral100;
  final Color neutral200;
  final Color neutral300;
  final Color neutral400;
  final Color neutral500;
  final Color neutral600;
  final Color neutral700;
  final Color neutral800;
  final Color neutral900;
  final Color neutral1000;
  final Brightness brightness;

  const NKPalette._({
    required this.primary,
    required this.primaryHover,
    required this.onPrimary,
    required this.success,
    required this.onSuccess,
    required this.warning,
    required this.onWarning,
    required this.error,
    required this.onError,
    required this.info,
    required this.onInfo,
    required this.accent,
    required this.onAccent,
    required this.neutral0,
    required this.neutral50,
    required this.neutral100,
    required this.neutral200,
    required this.neutral300,
    required this.neutral400,
    required this.neutral500,
    required this.neutral600,
    required this.neutral700,
    required this.neutral800,
    required this.neutral900,
    required this.neutral1000,
    required this.brightness,
  });

  static const NKPalette light = NKPalette._(
    primary: Color(NKColors.primary500),
    primaryHover: Color(NKColors.primary600),
    onPrimary: Colors.white,
    success: Color(NKColors.success),
    onSuccess: Colors.white,
    warning: Color(NKColors.warning),
    onWarning: Colors.white,
    error: Color(NKColors.error),
    onError: Colors.white,
    info: Color(NKColors.info),
    onInfo: Colors.white,
    accent: Color(0xFF701E5F),
    onAccent: Colors.white,
    neutral0: Color(NKColors.neutral0),
    neutral50: Color(NKColors.neutral50),
    neutral100: Color(NKColors.neutral100),
    neutral200: Color(NKColors.neutral200),
    neutral300: Color(NKColors.neutral300),
    neutral400: Color(NKColors.neutral400),
    neutral500: Color(NKColors.neutral500),
    neutral600: Color(NKColors.neutral600),
    neutral700: Color(NKColors.neutral700),
    neutral800: Color(NKColors.neutral800),
    neutral900: Color(NKColors.neutral900),
    neutral1000: Color(NKColors.neutral1000),
    brightness: Brightness.light,
  );

  static const NKPalette dark = NKPalette._(
    primary: Color(0xFF90CAF9),
    primaryHover: Color(0xFF64B5F6),
    onPrimary: Color(0xFF121212),
    success: Color(0xFF81C784),
    onSuccess: Color(0xFF121212),
    warning: Color(0xFFFFB74D),
    onWarning: Color(0xFF121212),
    error: Color(0xFFE57373),
    onError: Color(0xFF121212),
    info: Color(0xFF64B5F6),
    onInfo: Color(0xFF121212),
    accent: Color(0xFFC084B6),
    onAccent: Color(0xFF121212),
    neutral0: Color(0xFF121212),
    neutral50: Color(0xFF1A1A1A),
    neutral100: Color(0xFF1E1E1E),
    neutral200: Color(0xFF2C2C2C),
    neutral300: Color(0xFF333333),
    neutral400: Color(0xFF424242),
    neutral500: Color(0xFF616161),
    neutral600: Color(0xFF757575),
    neutral700: Color(0xFF9E9E9E),
    neutral800: Color(0xFFBDBDBD),
    neutral900: Color(0xFFE0E0E0),
    neutral1000: Colors.white,
    brightness: Brightness.dark,
  );

  static NKPalette of(BuildContext context) {
    return Theme.of(context).brightness == Brightness.dark ? dark : light;
  }
}
