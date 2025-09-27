import 'package:flutter/material.dart';
import 'package:flutter_web/main.dart';

class ProjectsSection extends StatelessWidget {
  const ProjectsSection({super.key});

  @override
  Widget build(BuildContext context) {
    final width = MediaQuery.of(context).size.width;
    final isDesktop = width > kDesktopWidth;
    final isTablet = width > kTabletWidth && width <= kDesktopWidth;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text('Featured Projects', style: Theme.of(context).textTheme.headlineMedium),
        const Divider(color: kAccentColor, thickness: 3, endIndent: 200),
        const SizedBox(height: 20),
        GridView.builder(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          gridDelegate: SliverGridDelegateWithMaxCrossAxisExtent(
            maxCrossAxisExtent: isDesktop ? 420 : (isTablet ? 360 : 600),
            crossAxisSpacing: 20,
            mainAxisSpacing: 20,
            childAspectRatio: isDesktop ? 1.1 : 1.4,
          ),
          itemCount: 3,
          itemBuilder: (context, index) {
            return ProjectCard(
              title: 'Project ${index + 1}',
              subtitle: 'E-Commerce Redesign',
              description:
                  'A responsive e-commerce app built with Flutter. Focus on checkout flow and Riverpod state management.',
              tags: const ['Flutter', 'Riverpod', 'Web'],
            );
          },
        )
      ],
    );
  }
}

class ProjectCard extends StatelessWidget {
  final String title;
  final String subtitle;
  final String description;
  final List<String> tags;
  const ProjectCard({required this.title, required this.subtitle, required this.description, required this.tags});

  @override
  Widget build(BuildContext context) {
    return Card(
  color: const Color(0xFF1A1A1A),
  elevation: 3,
  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
  child: Padding(
    padding: const EdgeInsets.all(16.0),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(title,
            style: Theme.of(context).textTheme.bodyLarge!.copyWith(
                  fontWeight: FontWeight.bold,
                  color: kPrimaryColor,
                )),
        const SizedBox(height: 6),
        Text(subtitle,
            style: Theme.of(context).textTheme.bodyMedium!
                .copyWith(color: Colors.white70)),
        const SizedBox(height: 12),
        Text(description,
            style: Theme.of(context).textTheme.bodyMedium!
                .copyWith(color: Colors.white70)),
        const Spacer(),
        Wrap(
          spacing: 8,
          children: tags
              .map(
                (t) => Chip(
                  backgroundColor: kAccentColor.withOpacity(0.2),
                  label: Text(
                    t,
                    style: TextStyle(color: kPrimaryColor),
                  ),
                ),
              )
              .toList(),
        ),
        const SizedBox(height: 8),
        Align(
          alignment: Alignment.centerRight,
          child: TextButton(
            onPressed: () {},
            style: TextButton.styleFrom(
              foregroundColor: kPrimaryColor,
            ),
            child: const Text('View Project'),
          ),
        )
      ],
    ),
  ),
);

  }
}
