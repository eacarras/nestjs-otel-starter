import { NodeSDK } from '@opentelemetry/sdk-node';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { OTLPMetricExporter } from '@opentelemetry/exporter-metrics-otlp-http';
import { Resource } from '@opentelemetry/resources';
import { SemanticResourceAttributes } from '@opentelemetry/semantic-conventions';

const resource = new Resource({
  [SemanticResourceAttributes.SERVICE_NAME]: process.env.OTEL_SERVICE_NAME || 'nestjs-otel-starter',
  [SemanticResourceAttributes.SERVICE_VERSION]: '0.1.0',
});

const traceExporter = new OTLPTraceExporter();
const metricExporter = new OTLPMetricExporter();

export const sdk = new NodeSDK({
  resource,
  traceExporter,
  metricReader: new (require('@opentelemetry/sdk-metrics').PeriodicExportingMetricReader)({
    exporter: metricExporter,
  }),
  instrumentations: [getNodeAutoInstrumentations()],
});
