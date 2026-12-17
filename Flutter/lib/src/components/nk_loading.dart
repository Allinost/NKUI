import 'package:flutter/material.dart';
import '../tokens/tokens.dart';
import '../theme/nk_palette.dart';

enum NKLoadingVariant { spinner, dots, bar }
enum NKLoadingSize { sm, md, lg }

class NKLoading extends StatelessWidget {
  final NKLoadingVariant variant;
  final NKLoadingSize size;
  final String? text;
  final Color? color;

  const NKLoading({
    super.key,
    this.variant = NKLoadingVariant.spinner,
    this.size = NKLoadingSize.md,
    this.text,
    this.color,
  });

  @override
  Widget build(BuildContext context) {
    final p = NKPalette.of(context);
    final c = color ?? p.primary;
    final dim = switch (size) {
      NKLoadingSize.sm => 16.0,
      NKLoadingSize.md => 24.0,
      NKLoadingSize.lg => 32.0,
    };

    Widget indicator;
    switch (variant) {
      case NKLoadingVariant.spinner:
        indicator = SizedBox(
          width: dim,
          height: dim,
          child: CircularProgressIndicator(strokeWidth: 2, color: c),
        );
        break;
      case NKLoadingVariant.dots:
        indicator = Row(
          mainAxisSize: MainAxisSize.min,
          children: List.generate(
            3,
            (i) => Padding(
              padding: EdgeInsets.only(right: i == 2 ? 0 : dim * 0.18),
              child: Container(
                width: dim * 0.32,
                height: dim * 0.32,
                decoration: BoxDecoration(
                  color: c.withValues(alpha: 1 - i * 0.25),
                  shape: BoxShape.circle,
                ),
              ),
            ),
          ),
        );
        break;
      case NKLoadingVariant.bar:
        indicator = SizedBox(
          width: 120,
          child: LinearProgressIndicator(
            minHeight: 3,
            color: c,
            backgroundColor: c.withValues(alpha: 0.16),
            borderRadius: BorderRadius.circular(NKRadius.full),
          ),
        );
        break;
    }

    if (text == null || text!.isEmpty) return indicator;
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        indicator,
        const SizedBox(width: NKSpacing.sm),
        Text(
          text!,
          style: TextStyle(fontSize: NKTypography.fontSizeSm, color: p.neutral600),
        ),
      ],
    );
  }
}
