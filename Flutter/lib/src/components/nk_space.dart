import 'package:flutter/material.dart';
import '../tokens/tokens.dart';

enum NKSpaceDirection { horizontal, vertical }
enum NKSpaceAlign { start, center, end, stretch, baseline }

/// Layout helper matching Vue3 NkSpace: controls gap between children.
class NKSpace extends StatelessWidget {
  final List<Widget> children;
  final NKSpaceDirection direction;
  final double size;
  final bool wrap;
  final NKSpaceAlign align;

  const NKSpace({
    super.key,
    required this.children,
    this.direction = NKSpaceDirection.horizontal,
    this.size = NKSpacing.md,
    this.wrap = false,
    this.align = NKSpaceAlign.start,
  });

  CrossAxisAlignment get _crossAxisAlignment {
    switch (align) {
      case NKSpaceAlign.start:
        return CrossAxisAlignment.start;
      case NKSpaceAlign.center:
        return CrossAxisAlignment.center;
      case NKSpaceAlign.end:
        return CrossAxisAlignment.end;
      case NKSpaceAlign.stretch:
        return CrossAxisAlignment.stretch;
      case NKSpaceAlign.baseline:
        return CrossAxisAlignment.baseline;
    }
  }

  WrapAlignment get _wrapAlignment {
    switch (align) {
      case NKSpaceAlign.start:
        return WrapAlignment.start;
      case NKSpaceAlign.center:
        return WrapAlignment.center;
      case NKSpaceAlign.end:
        return WrapAlignment.end;
      default:
        return WrapAlignment.start;
    }
  }

  WrapCrossAlignment get _wrapCrossAlignment {
    switch (align) {
      case NKSpaceAlign.start:
        return WrapCrossAlignment.start;
      case NKSpaceAlign.center:
        return WrapCrossAlignment.center;
      case NKSpaceAlign.end:
        return WrapCrossAlignment.end;
      default:
        return WrapCrossAlignment.start;
    }
  }

  List<Widget> _spacedChildren() {
    if (children.isEmpty) return const [];
    final result = <Widget>[];
    for (var i = 0; i < children.length; i++) {
      result.add(children[i]);
      if (i != children.length - 1) {
        result.add(SizedBox(width: size, height: size));
      }
    }
    return result;
  }

  @override
  Widget build(BuildContext context) {
    if (children.isEmpty) return const SizedBox.shrink();
    if (direction == NKSpaceDirection.vertical) {
      return Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: _crossAxisAlignment,
        textBaseline: align == NKSpaceAlign.baseline ? TextBaseline.alphabetic : null,
        children: _spacedChildren(),
      );
    }
    if (wrap) {
      return Wrap(
        spacing: size,
        runSpacing: size,
        alignment: _wrapAlignment,
        crossAxisAlignment: _wrapCrossAlignment,
        children: children,
      );
    }
    return Row(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: _crossAxisAlignment,
      textBaseline: align == NKSpaceAlign.baseline ? TextBaseline.alphabetic : null,
      children: _spacedChildren(),
    );
  }
}
