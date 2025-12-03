import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { formatCepInput, cleanCep } from '../utils/cepValidation';

const cepSchema = z.object({
  cep: z
    .string()
    .min(1, 'CEP é obrigatório')
    .refine(
      (val) => cleanCep(val).length === 8,
      'CEP deve conter 8 dígitos'
    ),
});

type CepFormData = z.infer<typeof cepSchema>;

interface CepFormProps {
  onSubmit: (cep: string) => void;
  isLoading?: boolean;
}

const CepForm = ({ onSubmit, isLoading = false }: CepFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<CepFormData>({
    resolver: zodResolver(cepSchema),
  });

  const cepValue = watch('cep');

  const handleCepChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCepInput(e.target.value);
    setValue('cep', formatted, { shouldValidate: true });
  };

  const onFormSubmit = (data: CepFormData) => {
    const cleanedCep = cleanCep(data.cep);
    onSubmit(cleanedCep);
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
      <div>
        <label
          htmlFor="cep"
          className="block text-sm font-bold text-gray-800 mb-2"
        >
          CEP
        </label>
        <div className="flex gap-2">
          <input
            id="cep"
            type="text"
            placeholder="00000-000"
            maxLength={9}
            {...register('cep')}
            onChange={handleCepChange}
            className="input-field flex-1"
            disabled={isLoading}
            aria-invalid={errors.cep ? 'true' : 'false'}
            aria-describedby={errors.cep ? 'cep-error' : undefined}
          />
          <button
            type="submit"
            disabled={isLoading || !cepValue}
            className="btn-primary whitespace-nowrap"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg
                  className="animate-spin h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Buscando...
              </span>
            ) : (
              'Buscar'
            )}
          </button>
        </div>
        {errors.cep && (
          <p id="cep-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.cep.message}
          </p>
        )}
      </div>
    </form>
  );
};

export default CepForm;

