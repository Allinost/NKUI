import 'package:flutter/material.dart';
import '../tokens/tokens.dart';
import 'nk_palette.dart';

class NKTheme {
  static ThemeData get light => _build(NKPalette.light);
  static ThemeData get dark => _build(NKPalette.dark);

  static ThemeData _build(NKPalette palette) {
    final isDark = palette.brightness == Brightness.dark;
    final baseScheme = ColorScheme.fromSeed(
      seedColor: palette.primary,
      brightness: palette.brightness,
    );
    final colorScheme = baseScheme.copyWith(
      primary: palette.primary,
      onPrimary: palette.onPrimary,
      surface: palette.neutral0,
      onSurface: palette.neutral900,
      error: palette.error,
      onError: palette.onError,
      outline: palette.neutral300,
    );

    return ThemeData(
      useMaterial3: true,
      brightness: palette.brightness,
      scaffoldBackgroundColor: isDark ? palette.neutral0 : palette.neutral50,
      colorScheme: colorScheme,
      appBarTheme: AppBarTheme(
        elevation: 0,
        centerTitle: true,
        backgroundColor: palette.neutral0,
        foregroundColor: palette.neutral900,
        surfaceTintColor: Colors.transparent,
      ),
      dividerColor: palette.neutral200,
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          minimumSize: const Size.fromHeight(NKSpacing.xl + NKSpacing.sm),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(NKRadius.md)),
        ),
      ),
      inputDecorationTheme: InputDecorationTheme(
        border: OutlineInputBorder(borderRadius: BorderRadius.circular(NKRadius.sm)),
        contentPadding: const EdgeInsets.symmetric(horizontal: NKSpacing.md, vertical: NKSpacing.sm),
      ),
    );
  }
}
