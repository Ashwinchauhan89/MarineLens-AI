"""Initial schema for MarineLens AI

Revision ID: 0001_initial_schema
Revises:
Create Date: 2026-11-06 00:00:00.000000

"""
from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision = '0001_initial_schema'
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        'datasets',
        sa.Column('id', sa.Integer(), autoincrement=True, nullable=False),
        sa.Column('created_at', sa.DateTime(), nullable=False),
        sa.Column('updated_at', sa.DateTime(), nullable=False),
        sa.Column('name', sa.String(length=128), nullable=False),
        sa.Column('provider', sa.String(length=128), nullable=False),
        sa.Column('version', sa.String(length=32), nullable=True),
        sa.Column('description', sa.Text(), nullable=True),
        sa.Column('file_path', sa.String(length=512), nullable=True),
        sa.Column('spatial_resolution_deg', sa.Float(), nullable=True),
        sa.Column('temporal_resolution', sa.String(length=32), nullable=True),
        sa.Column('lat_min', sa.Float(), nullable=True),
        sa.Column('lat_max', sa.Float(), nullable=True),
        sa.Column('lon_min', sa.Float(), nullable=True),
        sa.Column('lon_max', sa.Float(), nullable=True),
        sa.Column('start_date', sa.String(length=32), nullable=True),
        sa.Column('end_date', sa.String(length=32), nullable=True),
        sa.Column('status', sa.String(length=32), nullable=True),
        sa.Column('metadata_json', sa.JSON(), nullable=True),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_datasets_name'), 'datasets', ['name'], unique=True)
    op.create_index(op.f('ix_datasets_id'), 'datasets', ['id'], unique=False)

    op.create_table(
        'dataset_processing_jobs',
        sa.Column('id', sa.Integer(), autoincrement=True, nullable=False),
        sa.Column('created_at', sa.DateTime(), nullable=False),
        sa.Column('updated_at', sa.DateTime(), nullable=False),
        sa.Column('dataset_id', sa.Integer(), nullable=True),
        sa.Column('job_type', sa.String(length=64), nullable=False),
        sa.Column('status', sa.String(length=32), nullable=True),
        sa.Column('progress_percent', sa.Float(), nullable=True),
        sa.Column('error_message', sa.Text(), nullable=True),
        sa.Column('result_metadata', sa.JSON(), nullable=True),
        sa.ForeignKeyConstraint(['dataset_id'], ['datasets.id'], ),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_dataset_processing_jobs_id'), 'dataset_processing_jobs', ['id'], unique=False)

    op.create_table(
        'sst_observations',
        sa.Column('id', sa.Integer(), autoincrement=True, nullable=False),
        sa.Column('created_at', sa.DateTime(), nullable=False),
        sa.Column('updated_at', sa.DateTime(), nullable=False),
        sa.Column('region', sa.String(length=32), nullable=False),
        sa.Column('date', sa.Date(), nullable=False),
        sa.Column('sst', sa.Float(), nullable=False),
        sa.Column('climatology', sa.Float(), nullable=False),
        sa.Column('threshold90', sa.Float(), nullable=False),
        sa.Column('threshold95', sa.Float(), nullable=True),
        sa.Column('anomaly', sa.Float(), nullable=False),
        sa.Column('is_mhw', sa.Boolean(), nullable=True),
        sa.Column('category', sa.String(length=32), nullable=True),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index('idx_region_date', 'sst_observations', ['region', 'date'], unique=True)
    op.create_index(op.f('ix_sst_observations_date'), 'sst_observations', ['date'], unique=False)
    op.create_index(op.f('ix_sst_observations_id'), 'sst_observations', ['id'], unique=False)
    op.create_index(op.f('ix_sst_observations_region'), 'sst_observations', ['region'], unique=False)

    op.create_table(
        'mhw_events',
        sa.Column('id', sa.Integer(), autoincrement=True, nullable=False),
        sa.Column('created_at', sa.DateTime(), nullable=False),
        sa.Column('updated_at', sa.DateTime(), nullable=False),
        sa.Column('event_id', sa.String(length=64), nullable=False),
        sa.Column('name', sa.String(length=128), nullable=False),
        sa.Column('region', sa.String(length=64), nullable=False),
        sa.Column('region_code', sa.String(length=16), nullable=False),
        sa.Column('start_date', sa.Date(), nullable=False),
        sa.Column('end_date', sa.Date(), nullable=True),
        sa.Column('is_ongoing', sa.Boolean(), nullable=True),
        sa.Column('duration_days', sa.Float(), nullable=False),
        sa.Column('mean_intensity', sa.Float(), nullable=False),
        sa.Column('max_intensity', sa.Float(), nullable=False),
        sa.Column('cumulative_intensity', sa.Float(), nullable=False),
        sa.Column('category', sa.String(length=32), nullable=False),
        sa.Column('category_multiplier', sa.Float(), nullable=True),
        sa.Column('center_lat', sa.Float(), nullable=False),
        sa.Column('center_lon', sa.Float(), nullable=False),
        sa.Column('footprint_radius_km', sa.Float(), nullable=True),
        sa.Column('affected_area_km2', sa.Float(), nullable=True),
        sa.Column('impacted_reefs', sa.JSON(), nullable=True),
        sa.Column('description', sa.Text(), nullable=True),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index('idx_mhw_region_dates', 'mhw_events', ['region_code', 'start_date'], unique=False)
    op.create_index(op.f('ix_mhw_events_event_id'), 'mhw_events', ['event_id'], unique=True)
    op.create_index(op.f('ix_mhw_events_id'), 'mhw_events', ['id'], unique=False)

    op.create_table(
        'ml_models',
        sa.Column('id', sa.Integer(), autoincrement=True, nullable=False),
        sa.Column('created_at', sa.DateTime(), nullable=False),
        sa.Column('updated_at', sa.DateTime(), nullable=False),
        sa.Column('model_id', sa.String(length=64), nullable=False),
        sa.Column('name', sa.String(length=128), nullable=False),
        sa.Column('architecture', sa.String(length=128), nullable=False),
        sa.Column('version', sa.String(length=32), nullable=False),
        sa.Column('description', sa.Text(), nullable=True),
        sa.Column('training_period', sa.String(length=128), nullable=True),
        sa.Column('validation_period', sa.String(length=128), nullable=True),
        sa.Column('input_variables', sa.JSON(), nullable=True),
        sa.Column('supported_horizons', sa.JSON(), nullable=True),
        sa.Column('artifact_path', sa.String(length=512), nullable=True),
        sa.Column('metrics', sa.JSON(), nullable=True),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_ml_models_model_id'), 'ml_models', ['model_id'], unique=True)
    op.create_index(op.f('ix_ml_models_id'), 'ml_models', ['id'], unique=False)

    op.create_table(
        'forecasts',
        sa.Column('id', sa.Integer(), autoincrement=True, nullable=False),
        sa.Column('created_at', sa.DateTime(), nullable=False),
        sa.Column('updated_at', sa.DateTime(), nullable=False),
        sa.Column('model_id', sa.Integer(), nullable=True),
        sa.Column('model_name', sa.String(length=64), nullable=False),
        sa.Column('target_region', sa.String(length=32), nullable=False),
        sa.Column('initialization_date', sa.Date(), nullable=False),
        sa.Column('horizon_days', sa.Integer(), nullable=False),
        sa.Column('predictions_json', sa.JSON(), nullable=False),
        sa.Column('disclaimer', sa.Text(), nullable=True),
        sa.ForeignKeyConstraint(['model_id'], ['ml_models.id'], ),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_forecasts_id'), 'forecasts', ['id'], unique=False)

    op.create_table(
        'analysis_reports',
        sa.Column('id', sa.Integer(), autoincrement=True, nullable=False),
        sa.Column('created_at', sa.DateTime(), nullable=False),
        sa.Column('updated_at', sa.DateTime(), nullable=False),
        sa.Column('report_id', sa.String(length=64), nullable=False),
        sa.Column('title', sa.String(length=256), nullable=False),
        sa.Column('region', sa.String(length=32), nullable=False),
        sa.Column('author', sa.String(length=128), nullable=True),
        sa.Column('institution', sa.String(length=128), nullable=True),
        sa.Column('start_date', sa.Date(), nullable=False),
        sa.Column('end_date', sa.Date(), nullable=False),
        sa.Column('summary', sa.Text(), nullable=False),
        sa.Column('metrics_snapshot', sa.JSON(), nullable=True),
        sa.Column('events_snapshot', sa.JSON(), nullable=True),
        sa.Column('sections_config', sa.JSON(), nullable=True),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_analysis_reports_report_id'), 'analysis_reports', ['report_id'], unique=True)
    op.create_index(op.f('ix_analysis_reports_id'), 'analysis_reports', ['id'], unique=False)


def downgrade() -> None:
    op.drop_table('analysis_reports')
    op.drop_table('forecasts')
    op.drop_table('ml_models')
    op.drop_table('mhw_events')
    op.drop_table('sst_observations')
    op.drop_table('dataset_processing_jobs')
    op.drop_table('datasets')

